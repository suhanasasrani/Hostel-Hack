from PIL import Image, ImageDraw, ImageFont
import os, glob, shutil

ARTIFACTS_DIR = r"C:\Users\DELL\.gemini\antigravity-ide\brain\916a67d4-3704-4bd4-b71a-a07619648d1e"
OUT_DIR       = r"C:\Users\DELL\Desktop\hostel_hack\room-color-redesign-2\screenshots"
PDF_PATH      = r"C:\Users\DELL\Desktop\hostel_hack\room-color-redesign-2\HostelOS_Website_Screens.pdf"

# ── Map: ordered list of (filename-prefix, display-title) ────────────────────
PAGES = [
    ("01_login_student",   "1. Student / Parent Login Page"),
    ("02_login_admin",     "2. Admin Login Page"),
    ("03_student_dashboard","3. Student Dashboard"),
    ("04_student_room",    "4. Student — My Room"),
    ("05_student_fees",    "5. Student — Fees & Bills"),
    ("06_student_complaints","6. Student — Complaints"),
    ("07_student_leaves",  "7. Student — Leave Requests"),
    ("08_student_visitors","8. Student — Visitor Requests"),
    ("09_student_mess",    "9. Student — Mess Portal"),
    ("10_student_profile", "10. Student — My Profile"),
    ("11_parent_dashboard","11. Parent Dashboard"),
    ("12_admin_dashboard", "12. Admin Dashboard"),
    ("13_warden_dashboard","13. Warden Dashboard"),
]

A4_W, A4_H = 2480, 3508        # A4 at 300 dpi (portrait)
MARGIN      = 80
LABEL_H     = 90
BG_COLOR    = (245, 243, 240)  # matches site's --background
BORDER_CLR  = (30, 30, 30)
ACCENT_CLR  = (255, 217, 61)   # yellow-300 from the site
TEXT_CLR    = (30, 30, 30)

def find_screenshot(prefix):
    """Find the PNG in artifacts dir whose name starts with prefix."""
    for f in glob.glob(os.path.join(ARTIFACTS_DIR, f"{prefix}_*.png")):
        return f
    return None

def make_label_page(title, label_sub="HostelOS — Website Screenshot"):
    """Create a banner/divider page for a section."""
    img = Image.new("RGB", (A4_W, A4_H), BG_COLOR)
    d   = ImageDraw.Draw(img)

    # big black band
    d.rectangle([0, A4_H//2 - 160, A4_W, A4_H//2 + 160], fill=BORDER_CLR)
    # yellow accent strip
    d.rectangle([0, A4_H//2 - 170, A4_W, A4_H//2 - 160], fill=ACCENT_CLR)
    d.rectangle([0, A4_H//2 + 160, A4_W, A4_H//2 + 170], fill=ACCENT_CLR)

    # Try to use a font; fall back gracefully
    try:
        font_big  = ImageFont.truetype("arialbd.ttf", 120)
        font_small = ImageFont.truetype("arial.ttf",   60)
    except:
        font_big  = ImageFont.load_default()
        font_small = font_big

    # Title text centred
    bbox = d.textbbox((0, 0), title, font=font_big)
    tw = bbox[2] - bbox[0]
    d.text(((A4_W - tw)//2, A4_H//2 - 80), title, fill="white", font=font_big)

    bbox2 = d.textbbox((0, 0), label_sub, font=font_small)
    tw2 = bbox2[2] - bbox2[0]
    d.text(((A4_W - tw2)//2, A4_H//2 + 90), label_sub, fill="#aaaaaa", font=font_small)

    return img

def screenshot_to_a4(img_path, title):
    """
    Fit the screenshot into A4 portrait, add a label bar at the top.
    Returns an RGB PIL Image.
    """
    page = Image.new("RGB", (A4_W, A4_H), BG_COLOR)

    # ── label bar ─────────────────────────────────────────
    draw = ImageDraw.Draw(page)
    draw.rectangle([0, 0, A4_W, LABEL_H + 10], fill=BORDER_CLR)
    draw.rectangle([0, LABEL_H + 10, A4_W, LABEL_H + 18], fill=ACCENT_CLR)

    try:
        fnt = ImageFont.truetype("arialbd.ttf", 52)
    except:
        fnt = ImageFont.load_default()

    draw.text((MARGIN, 18), title, fill="white", font=fnt)

    # ── screenshot ────────────────────────────────────────
    ss = Image.open(img_path).convert("RGB")
    ss_w, ss_h = ss.size

    available_w = A4_W - 2 * MARGIN
    available_h = A4_H - LABEL_H - 18 - MARGIN * 2

    scale = min(available_w / ss_w, available_h / ss_h)
    new_w = int(ss_w * scale)
    new_h = int(ss_h * scale)

    ss_resized = ss.resize((new_w, new_h), Image.LANCZOS)

    x_off = MARGIN + (available_w - new_w) // 2
    y_off = LABEL_H + 18 + MARGIN

    page.paste(ss_resized, (x_off, y_off))

    # border around screenshot
    draw.rectangle(
        [x_off - 4, y_off - 4, x_off + new_w + 4, y_off + new_h + 4],
        outline=BORDER_CLR, width=6
    )

    return page

# ─── BUILD PDF ───────────────────────────────────────────────────────────────
print("Building PDF...")
pdf_pages = []

# Cover page
cover = Image.new("RGB", (A4_W, A4_H), BORDER_CLR)
draw  = ImageDraw.Draw(cover)
draw.rectangle([0, 0, A4_W, 24], fill=ACCENT_CLR)
draw.rectangle([0, A4_H - 24, A4_W, A4_H], fill=ACCENT_CLR)

try:
    f_title = ImageFont.truetype("arialbd.ttf", 180)
    f_sub   = ImageFont.truetype("arial.ttf",    80)
    f_small = ImageFont.truetype("arial.ttf",    55)
except:
    f_title = f_sub = f_small = ImageFont.load_default()

# HostelOS big text
main_text = "HostelOS"
bb = draw.textbbox((0,0), main_text, font=f_title)
draw.text(((A4_W - (bb[2]-bb[0]))//2, A4_H//2 - 300), main_text, fill=ACCENT_CLR, font=f_title)

sub_text = "AI Smart Hostel Management System"
bb2 = draw.textbbox((0,0), sub_text, font=f_sub)
draw.text(((A4_W - (bb2[2]-bb2[0]))//2, A4_H//2 - 60), sub_text, fill="white", font=f_sub)

ver_text = "Website Screenshots  •  All 4 Portals  •  13 Pages"
bb3 = draw.textbbox((0,0), ver_text, font=f_small)
draw.text(((A4_W - (bb3[2]-bb3[0]))//2, A4_H//2 + 100), ver_text, fill="#888888", font=f_small)

pdf_pages.append(cover)

# Content pages
missing = []
for prefix, title in PAGES:
    src = find_screenshot(prefix)
    if src:
        print(f"  Adding: {title}")
        pdf_pages.append(screenshot_to_a4(src, title))
        # also copy to screenshots folder
        shutil.copy(src, os.path.join(OUT_DIR, f"{prefix}.png"))
    else:
        print(f"  MISSING: {prefix}")
        missing.append(prefix)

# Save PDF
pdf_pages[0].save(
    PDF_PATH, "PDF",
    save_all=True,
    append_images=pdf_pages[1:],
    resolution=150
)

print(f"\nPDF saved: {PDF_PATH}")
print(f"Pages: {len(pdf_pages)} (1 cover + {len(pdf_pages)-1} screenshots)")
if missing:
    print(f"Missing: {missing}")
else:
    print("All 13 pages captured successfully!")
