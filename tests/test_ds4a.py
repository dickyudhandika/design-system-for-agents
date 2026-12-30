#!/usr/bin/env python3
"""Regression tests for the ds4a scripts.

Run from the skill root:
  python3 -m unittest discover -s tests -v
"""
import io
import json
import re
import shutil
import sys
import tempfile
import unittest
from contextlib import redirect_stdout, redirect_stderr
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS = ROOT / "scripts"
LIB = ROOT / "library"
sys.path.insert(0, str(SCRIPTS))

import resolve as R  # noqa: E402
import specimens as SPEC  # noqa: E402
import apply as APPLY  # noqa: E402
import blend as BLEND  # noqa: E402

# build-preview.py cannot be imported by name; load it explicitly once.
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("build_preview_mod", SCRIPTS / "build-preview.py")
build_preview = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build_preview)


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return path


class Base(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.project = Path(self._tmp.name)
        write(self.project / ".ds4a" / "project.md", "---\ntone: neutral\ntype: dashboard\n---\n")

    def tearDown(self):
        self._tmp.cleanup()

    def resolve(self):
        doc, info = R.resolve(LIB, "neutral", self.project / ".ds4a" / "project.md", "dashboard")
        return doc, info


class ResolveTests(Base):
    def test_generated_marker_and_layer_note(self):
        doc, info = self.resolve()
        self.assertIn(R.MARKER, doc)
        self.assertIn("core v1 + tone neutral v1 + project overlay", info["layers"])
        self.assertIn("## Components", doc)

    def test_overlay_metadata_does_not_leak_into_tokens(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\nspecimens: [pill]\n"
              "source-of-truth: src/lib/design-tokens.ts\n---\n")
        doc, info = self.resolve()
        self.assertNotIn("specimens:", doc)
        self.assertNotIn("source-of-truth:", doc)
        self.assertIn("colors:", doc)

    def test_exclude_components_and_replace_section(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\nexclude_components: [Tabs]\n---\n\n"
              "## Colors\n\n<!-- replace -->\n\nOnly warm colors here.\n")
        doc, info = self.resolve()
        self.assertEqual(info["excluded"], ["Tabs"])
        self.assertNotIn("### Tabs", doc)
        self.assertNotIn("### Token roles", doc)
        self.assertIn("Only warm colors here.", doc)

    def test_default_phone_sizes_frontmatter_and_placeholders(self):
        doc, info = self.resolve()
        self.assertEqual(info["phone"]["title-h1"], "title-h3")
        self.assertEqual(info["phone"]["title-h2"], "title-h4")
        self.assertEqual(info["phone"]["title-h3"], "title-h3")
        self.assertEqual(info["phone"]["label-md"], "label-md")
        self.assertEqual(info["phone_below"], "48rem")
        self.assertEqual(info["phone_warnings"], [])
        self.assertIn("    phone: title-h3\n", doc)
        self.assertIn("    phone: title-h4\n", doc)
        self.assertNotIn("    phone: title-h3\n    fontFamily", doc)
        self.assertIn("\nphone-below: 48rem\n", doc)
        lib = self.project / "lib"
        shutil.copytree(LIB, lib)
        core = (lib / "core.md").read_text(encoding="utf-8")
        core = core.replace("## Typography\n", "## Typography\n\n{{typography.title-h1.phone}} {{typography.title-h2.phone}} "
                            "{{typography.title-h3.phone}} {{typography.label-md.phone}} {{phone-below}}\n", 1)
        (lib / "core.md").write_text(core, encoding="utf-8")
        doc2, _ = R.resolve(lib, "neutral", None, None)
        self.assertIn("title-h3 title-h4 title-h3 label-md 48rem", doc2)

    def test_phone_override_and_phone_below(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\nphone-below: 40rem\n"
              "typography:\n  title-h1:\n    phone: title-h5\n  title-h2:\n    phone: same\n---\n")
        doc, info = self.resolve()
        self.assertEqual(info["phone"]["title-h1"], "title-h5")
        self.assertEqual(info["phone"]["title-h2"], "title-h2")
        self.assertEqual(info["phone_below"], "40rem")
        self.assertIn("phone-below: 40rem", doc)
        self.assertIn("phone: title-h5", doc)
        self.assertNotIn("phone: title-h4", doc)
        self.assertNotIn("phone: title-h2", doc)

    def test_phone_precedence_project_over_tone_over_default(self):
        lib = self.project / "lib"
        shutil.copytree(LIB, lib)
        tone_path = lib / "tones" / "neutral.md"
        text = tone_path.read_text(encoding="utf-8")
        tone_path.write_text(text.replace("    fontSize: 48px\n", "    fontSize: 48px\n    phone: title-h6\n", 1),
                             encoding="utf-8")
        _, info = R.resolve(lib, "neutral", None, None)
        self.assertEqual(info["phone"]["title-h1"], "title-h6")
        self.assertEqual(info["phone"]["title-h2"], "title-h4")
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\ntypography:\n  title-h1:\n    phone: title-h5\n---\n")
        _, info = R.resolve(lib, "neutral", self.project / ".ds4a" / "project.md", "dashboard")
        self.assertEqual(info["phone"]["title-h1"], "title-h5")

    def test_invalid_phone_step_warns_and_falls_back(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\ntypography:\n"
              "  title-h1:\n    phone: title-h9\n  title-h3:\n    phone: title-h1\n---\n")
        doc, info = self.resolve()
        self.assertEqual(info["phone"]["title-h1"], "title-h1")
        self.assertEqual(info["phone"]["title-h3"], "title-h1")
        self.assertEqual(len(info["phone_warnings"]), 2)
        self.assertTrue(any("title-h9" in w and "not in typography" in w for w in info["phone_warnings"]))
        self.assertTrue(any("larger" in w for w in info["phone_warnings"]))
        self.assertNotIn("phone: title-h9", doc)
        with redirect_stderr(io.StringIO()) as err:
            sys.argv = ["resolve.py", "--project", str(self.project), "--tone", "neutral", "--check"]
            self.assertEqual(R.main(), 0)
        self.assertIn("WARNING typography:", err.getvalue())


class SpecimenTests(Base):
    def make_component(self):
        write(self.project / "src" / "components" / "Pill.tsx",
              'export function Pill({ label = "Live" }) {\n'
              '  return (<span className="pill">{label}</span>);\n}\n')

    def test_add_registers_and_loads(self):
        self.make_component()
        args = type("A", (), {"name": "Pill", "source": "src/components/Pill.tsx", "html": None,
                              "title": None, "contract": None, "captured": None, "force": False,
                              "no_build": True})()
        with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
            self.assertEqual(SPEC.add(args, self.project, LIB), 0)
        text = (self.project / ".ds4a" / "specimens" / "pill.html").read_text()
        self.assertIn("ds4a:specimen", text)
        self.assertIn("source: src/components/Pill.tsx", text)
        self.assertIn("Live", text)
        self.assertIn("specimens: [pill]", (self.project / ".ds4a" / "project.md").read_text())
        loaded = SPEC.load(self.project)
        self.assertEqual(loaded[0]["title"], "Pill")
        self.assertEqual(loaded[0]["status"], "ok")

    def test_scan_finds_uncovered_components_and_skips_contracts(self):
        self.make_component()
        write(self.project / "src" / "components" / "Button.tsx", "export const Button = () => <button />;")
        rows = SPEC.scan(self.project, LIB)
        self.assertEqual([r["slug"] for r in rows], ["pill"])

    def test_registered_filter_hides_unlisted_files(self):
        self.make_component()
        write(self.project / ".ds4a" / "specimens" / "pill.html",
              "<!-- ds4a:specimen\ntitle: Pill\n-->\n<span>one</span>")
        write(self.project / ".ds4a" / "specimens" / "other.html",
              "<!-- ds4a:specimen\ntitle: Other\n-->\n<span>two</span>")
        self.assertEqual([s["slug"] for s in SPEC.load(self.project, ["pill"])], ["pill"])
        self.assertEqual(len(SPEC.load(self.project, None)), 2)


class ApplyTests(Base):
    def test_apply_writes_tokens_and_check_is_clean(self):
        _, info = self.resolve()
        tokens = APPLY.expected_tokens(info, APPLY.layer_texts(LIB, "neutral", None))
        out = self.project / APPLY.DEFAULT_OUT
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(APPLY.css_file(info, tokens), encoding="utf-8")
        self.assertIn("--color-primary", out.read_text())
        self.assertIn(APPLY.MARKER, out.read_text())
        with redirect_stdout(io.StringIO()):
            self.assertEqual(APPLY.check(self.project, out, tokens), 0)

    def test_check_reports_drift_and_hardcoded_values(self):
        _, info = self.resolve()
        tokens = APPLY.expected_tokens(info, APPLY.layer_texts(LIB, "neutral", None))
        out = self.project / APPLY.DEFAULT_OUT
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(APPLY.css_file(info, tokens).replace("#2563EB", "#000000"), encoding="utf-8")
        write(self.project / "src" / "app.css", ".x { color: #2563EB; padding: 24px; }\n")
        buf = io.StringIO()
        with redirect_stdout(buf):
            rc = APPLY.check(self.project, out, tokens)
        report = buf.getvalue()
        self.assertEqual(rc, 0)
        self.assertIn("drift: --color-primary", report)
        self.assertIn("candidate: src/app.css:1 uses #2563EB", report)
        self.assertIn("candidate: src/app.css:1 uses 24px", report)


    def test_apply_phone_media_block_in_both_outputs_and_check(self):
        _, info = self.resolve()
        texts = APPLY.layer_texts(LIB, "neutral", self.project / ".ds4a" / "project.md")
        for tailwind, out_rel, lh, ls in (
            (False, APPLY.DEFAULT_OUT, "--leading", "--tracking"),
            (True, APPLY.THEME_OUT, "--line-height", "--letter-spacing"),
        ):
            tokens = APPLY.expected_tokens(info, texts, tailwind)
            phone = APPLY.phone_tokens(info, tailwind)
            css = APPLY.css_file(info, tokens, tailwind)
            self.assertIn("@media (width < 48rem) {", css)
            media = css[css.index("@media (width < 48rem)"):]
            self.assertIn(":root {", media)
            self.assertIn("--text-title-h1: 32px;", media)
            self.assertIn(f"--text-title-h1{lh}: 1.2;", media)
            self.assertIn(f"--text-title-h1{ls}: -0.01em;", media)
            self.assertNotIn("--text-title-h1--family", media)
            self.assertNotIn("--text-title-h1--weight", media)
            self.assertNotIn("--text-title-h1--font-weight", media)
            if tailwind:
                self.assertLess(css.index("@theme {"), css.index("@media (width < 48rem)"))
            out = self.project / out_rel
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(css, encoding="utf-8")
            with redirect_stdout(io.StringIO()) as buf:
                self.assertEqual(APPLY.check(self.project, out, tokens, False, phone, "48rem"), 0)
            self.assertIn("clean (", buf.getvalue())
            self.assertNotIn("drift:", buf.getvalue())
            self.assertNotIn("stale", buf.getvalue())
            self.assertNotIn("missing", buf.getvalue())
            out.write_text(css.replace("--text-title-h1: 32px;", "--text-title-h1: 30px;", 1), encoding="utf-8")
            with redirect_stdout(io.StringIO()) as buf:
                APPLY.check(self.project, out, tokens, False, phone, "48rem")
            self.assertIn("drift (phone): --text-title-h1", buf.getvalue())
            self.assertNotIn("drift: --text-title-h1", buf.getvalue())

    def test_check_reports_phone_breakpoint_drift_in_both_outputs(self):
        _, info = self.resolve()
        texts = APPLY.layer_texts(LIB, "neutral", self.project / ".ds4a" / "project.md")
        for tailwind, out_rel in ((False, APPLY.DEFAULT_OUT), (True, APPLY.THEME_OUT)):
            tokens = APPLY.expected_tokens(info, texts, tailwind)
            phone = APPLY.phone_tokens(info, tailwind)
            css = APPLY.css_file(info, tokens, tailwind)
            out = self.project / out_rel
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(css.replace("@media (width < 48rem)", "@media (width < 20rem)"), encoding="utf-8")
            with redirect_stdout(io.StringIO()) as buf:
                APPLY.check(self.project, out, tokens, False, phone, "48rem")
            self.assertIn("drift (phone): breakpoint is 20rem", buf.getvalue())
            out.write_text(css, encoding="utf-8")
            write(self.project / ".ds4a" / "project.md",
                  "---\ntone: neutral\ntype: dashboard\nphone-below: 40rem\n---\n")
            _, info2 = self.resolve()
            texts2 = APPLY.layer_texts(LIB, "neutral", self.project / ".ds4a" / "project.md")
            tokens2 = APPLY.expected_tokens(info2, texts2, tailwind)
            phone2 = APPLY.phone_tokens(info2, tailwind)
            with redirect_stdout(io.StringIO()) as buf:
                APPLY.check(self.project, out, tokens2, False, phone2, "40rem")
            self.assertIn("drift (phone): breakpoint is 48rem", buf.getvalue())
            write(self.project / ".ds4a" / "project.md", "---\ntone: neutral\ntype: dashboard\n---\n")

    def test_check_still_checks_content_after_phone_block(self):
        _, info = self.resolve()
        texts = APPLY.layer_texts(LIB, "neutral", self.project / ".ds4a" / "project.md")
        for tailwind, out_rel in ((False, APPLY.DEFAULT_OUT), (True, APPLY.THEME_OUT)):
            tokens = APPLY.expected_tokens(info, texts, tailwind)
            phone = APPLY.phone_tokens(info, tailwind)
            css = APPLY.css_file(info, tokens, tailwind)
            out = self.project / out_rel
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(css + "\n:root { --color-primary: #00ff00; --text-bogus: 3px; }\n", encoding="utf-8")
            with redirect_stdout(io.StringIO()) as buf:
                APPLY.check(self.project, out, tokens, False, phone, "48rem")
            report = buf.getvalue()
            self.assertIn("drift: --color-primary", report)
            self.assertIn("stale: --text-bogus", report)
            self.assertNotIn("clean (", report)

    def test_check_flags_second_media_block(self):
        _, info = self.resolve()
        texts = APPLY.layer_texts(LIB, "neutral", self.project / ".ds4a" / "project.md")
        for tailwind, out_rel in ((False, APPLY.DEFAULT_OUT), (True, APPLY.THEME_OUT)):
            tokens = APPLY.expected_tokens(info, texts, tailwind)
            phone = APPLY.phone_tokens(info, tailwind)
            css = APPLY.css_file(info, tokens, tailwind)
            out = self.project / out_rel
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(css + "\n@media (width < 30rem) { :root { --text-title-h1: 99px; } }\n",
                           encoding="utf-8")
            with redirect_stdout(io.StringIO()) as buf:
                self.assertEqual(APPLY.check(self.project, out, tokens, True, phone, "48rem"), 1)
            self.assertIn("stale (media): unexpected @media", buf.getvalue())

    def test_apply_phone_target_missing_line_height_uses_normal(self):
        lib = self.project / "lib"
        shutil.copytree(LIB, lib)
        tone_path = lib / "tones" / "neutral.md"
        text = tone_path.read_text(encoding="utf-8")
        text, changed = re.subn(r"(  title-h3:\n(?:    [^\n]+\n)*?)    lineHeight: [^\n]+\n", r"\1", text, count=1)
        self.assertEqual(changed, 1)
        tone_path.write_text(text, encoding="utf-8")
        core_path = lib / "core.md"
        core_path.write_text(core_path.read_text(encoding="utf-8").replace(
            "{{typography.title-h3.lineHeight}}", "normal"), encoding="utf-8")
        _, info = R.resolve(lib, "neutral", self.project / ".ds4a" / "project.md", "dashboard")
        texts = APPLY.layer_texts(lib, "neutral", self.project / ".ds4a" / "project.md")
        plain = APPLY.phone_tokens(info, False)
        tailwind = APPLY.phone_tokens(info, True)
        self.assertEqual(plain["--text-title-h1--leading"], "normal")
        self.assertEqual(tailwind["--text-title-h1--line-height"], "normal")
        self.assertIn("--text-title-h1--leading: normal;",
                      APPLY.css_file(info, APPLY.expected_tokens(info, texts, False), False))
        entries = [build_preview.make_entry(lib, "project", "neutral · this project", "neutral",
                                           self.project / ".ds4a" / "project.md", "dashboard")]
        page = build_preview.build(entries, "dashboard", R.read_layer(lib / "core.md")[1],
                                   R.load_matrix(ROOT / "references" / "component-matrix.md")[0],
                                   SPEC.load(self.project), set())
        self.assertIn("32px · 600 · normal · -0.01em", page)

    def test_apply_phone_override_below_and_one_hop(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\nphone-below: 40rem\n"
              "typography:\n  title-h3:\n    phone: title-h5\n---\n")
        _, info = self.resolve()
        phone = APPLY.phone_tokens(info, False)
        self.assertEqual(phone["--text-title-h1"], "32px")
        self.assertEqual(phone["--text-title-h3"], "20px")
        tokens = APPLY.expected_tokens(info, APPLY.layer_texts(LIB, "neutral", self.project / ".ds4a" / "project.md"))
        self.assertIn("@media (width < 40rem) {", APPLY.css_file(info, tokens))


class PreviewTests(Base):
    def test_preview_has_specimens_contracts_and_copy(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\nexclude_components: [Tabs]\n"
              "specimens: [pill]\n---\n")
        write(self.project / ".ds4a" / "specimens" / "pill.html",
              "<!-- ds4a:specimen\ntitle: Pill\nsource: src/components/Pill.tsx\n"
              f"captured: 2026-11-17\ncontract: Badge\n-->\n<span class=\"pill\">Live</span>")
        write(self.project / "src" / "components" / "Pill.tsx", "export const Pill = () => <span />;")
        _, info = self.resolve()
        entries = [build_preview.make_entry(LIB, "project", "neutral · this project", "neutral",
                                           self.project / ".ds4a" / "project.md", "dashboard")]
        core_body = R.read_layer(LIB / "core.md")[1]
        matrix = R.load_matrix(ROOT / "references" / "component-matrix.md")[0]
        page = build_preview.build(entries, "dashboard", core_body, matrix,
                                   SPEC.load(self.project), {R.norm("Tabs")})
        self.assertIn('id="specimens"', page)
        self.assertIn("Project specimens", page)
        self.assertIn('id="contracts"', page)
        self.assertIn("st-specimen", page)
        self.assertIn("st-excluded", page)
        self.assertIn("data-copy=", page)
        self.assertIn('class="cmp excluded"', page)

    def test_preview_typography_shows_computer_phone_and_model_data(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\nphone-below: 40rem\n"
              "typography:\n  title-h1:\n    phone: title-h5\n---\n")
        entries = [build_preview.make_entry(LIB, "project", "neutral · this project", "neutral",
                                           self.project / ".ds4a" / "project.md", "dashboard")]
        core_body = R.read_layer(LIB / "core.md")[1]
        matrix = R.load_matrix(ROOT / "references" / "component-matrix.md")[0]
        page = build_preview.build(entries, "dashboard", core_body, matrix, SPEC.load(self.project), set())
        self.assertIn('class="trow has-phone"', page)
        self.assertIn(">Computer<", page)
        self.assertIn(">Phone<", page)
        self.assertIn('Phone</span><code>title-h5</code><span class="tval" data-live-phone="typography.title-h1">',
                      page)
        self.assertIn('<div class="tphone" style="font:var(--t-title-h1)">', page)
        self.assertIn('<div class="tsample t-title-h5 t-phone" style="font-weight:inherit;font-family:inherit">',
                      page)
        self.assertEqual(page.count("color-mix(in srgb,var(--color-muted) 92%,var(--color-foreground))"), 2)
        self.assertNotIn(".btn-secondary.is-hover{background:var(--color-border)}", page)
        self.assertNotIn(".btn-secondary:hover{background:var(--color-border)}", page)
        model = json.loads(re.search(r'<script type="application/json" id="ds-model">(.*?)</script>', page, re.S)
                           .group(1))
        proj = model["tones"]["project"]
        self.assertEqual(proj["phoneBelow"], "40rem")
        specs = dict(proj["type"])
        self.assertEqual(specs["title-h1"]["phone"], "title-h5")
        self.assertEqual(specs["title-h2"]["phone"], "title-h4")
        self.assertEqual(specs["title-h3"]["phone"], "title-h3")

    def test_phone_sample_inherits_step_weight_and_prints_it(self):
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\ntypography:\n  title-h1:\n    fontWeight: 800\n---\n")
        entries = [build_preview.make_entry(LIB, "project", "neutral · this project", "neutral",
                                           self.project / ".ds4a" / "project.md", "dashboard")]
        core_body = R.read_layer(LIB / "core.md")[1]
        matrix = R.load_matrix(ROOT / "references" / "component-matrix.md")[0]
        page = build_preview.build(entries, "dashboard", core_body, matrix, SPEC.load(self.project), set())
        self.assertIn('<div class="tphone" style="font:var(--t-title-h1)">', page)
        self.assertIn('<div class="tsample t-title-h3 t-phone" style="font-weight:inherit;font-family:inherit">',
                      page)
        self.assertNotIn('style="font-family:var(--ff-title);font-weight:800"', page)
        self.assertIn('Phone</span><code>title-h3</code><span class="tval" '
                      'data-live-phone="typography.title-h1">32px · 800 · 1.2 · -0.01em</span>', page)


class HoverContrastTests(Base):
    def test_secondary_hover_readable_all_tones_and_overlay(self):
        cases = []
        for path in sorted((LIB / "tones").glob("*.md")):
            fm, _, _ = R.read_layer(path)
            colors = fm.get("colors", {})
            base = {k: R.unquote(v.value) for k, v in colors.items() if isinstance(v, R.Leaf)}
            cases.append((path.stem, base["muted"], base["foreground"]))
            dark = colors.get("dark")
            if isinstance(dark, dict):
                merged = {**base, **{k: R.unquote(v.value) for k, v in dark.items() if isinstance(v, R.Leaf)}}
                cases.append((path.stem + " dark", merged["muted"], merged["foreground"]))
        write(self.project / ".ds4a" / "project.md",
              "---\ntone: neutral\ntype: dashboard\ncolors:\n  border: \"#262626\"\n"
              "  muted: \"#EFEFEF\"\n  foreground: \"#2E0A0C\"\n---\n")
        _, info = self.resolve()
        colors = {k: R.unquote(v.value) for k, v in info["tree"]["colors"].items() if isinstance(v, R.Leaf)}
        cases.append(("kedai overlay", colors["muted"], colors["foreground"]))
        for label, muted, foreground in cases:
            m, f = R._rgb(muted), R._rgb(foreground)
            hover = tuple(round(x * 0.92 + y * 0.08) for x, y in zip(m, f))
            self.assertGreaterEqual(R.contrast(f, hover), 4.5, label)
            self.assertNotEqual(hover, m, label)
            if R._lum(m) > 0.5:
                self.assertLess(sum(hover), sum(m), label)
            else:
                self.assertGreater(sum(hover), sum(m), label)


class BlendTests(Base):
    def setUp(self):
        super().setUp()
        write(self.project / "src" / "styles" / "globals.css",
              ":root { --color-primary: #1A5EFF; --spacing-xl: 24px; --radius-md: 0px; }\n")
        write(self.project / "DESIGN.md",
              "# Hand-written\n\n## Colors\n\n| Token | Value | Role |\n|---|---|---|\n"
              "| `primary` | `#2563EB` | CTA |\n\n## Layout\n\n### Spacing system\n\n"
              "| Token | Value | Typical use |\n|---|---|---|\n| `xl` | 24px | Cards |\n\n"
              "## Do's and Don'ts\n\n- ✅ **Do** keep one primary action per screen.\n"
              "- ❌ **Don't** add shadows to cards.\n")

    def test_report_finds_conflict(self):
        doc_fm, doc_body = BLEND.read_design(self.project / "DESIGN.md")
        doc = BLEND.doc_tokens(doc_fm, doc_body)
        code, sources = BLEND.discover_code(self.project)
        tokens = {g: {} for g in BLEND.TOKEN_GROUPS}
        conflicts = BLEND.merge_groups(tokens, doc, "DESIGN.md", {}, "DESIGN.md")
        conflicts += BLEND.merge_groups(tokens, code, "code", {}, "code")
        self.assertEqual(tokens["colors"]["primary"], "#1A5EFF")
        self.assertTrue(any(c[0] == "colors.primary" for c in conflicts))

    def test_write_overlay_keeps_hand_written_doc(self):
        with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
            sys.argv = ["blend.py", "--project", str(self.project), "--library", str(LIB), "--write-overlay"]
            self.assertEqual(BLEND.main(), 0)
        overlay = (self.project / ".ds4a" / "project.md").read_text()
        self.assertIn("primary: \"#1A5EFF\"", overlay)
        self.assertIn("Project notes", overlay)
        self.assertTrue((self.project / "DESIGN.md").read_text().startswith("# Hand-written"))
        self.assertTrue((self.project / "DESIGN.generated.md").exists())
        self.assertIn(R.MARKER, (self.project / "DESIGN.generated.md").read_text())

    def test_adopt_replaces_doc_and_backs_it_up(self):
        with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
            sys.argv = ["blend.py", "--project", str(self.project), "--library", str(LIB), "--adopt"]
            self.assertEqual(BLEND.main(), 0)
        self.assertIn(R.MARKER, (self.project / "DESIGN.md").read_text())
        self.assertTrue((self.project / ".ds4a" / "DESIGN.md.pre-ds4a.md").exists())
        self.assertFalse((self.project / "DESIGN.generated.md").exists())


if __name__ == "__main__":
    unittest.main()
