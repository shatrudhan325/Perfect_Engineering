"""Crop brochure assets at the embedded image resolution and generate WebP copies."""
import argparse
import io
import json
from pathlib import Path

import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
REFERENCE_SIZE = (337, 477)
CROPS = []


def add(page, category, filename, bounds, caption, alt, status="brochure-source"):
    CROPS.append((page, category, filename, bounds, caption, alt, status))


def series(page, category, bounds, entries, status="brochure-source"):
    if len(bounds) != len(entries):
        raise ValueError(f"Crop count mismatch on page {page}")
    for rectangle, (name, caption, alt) in zip(bounds, entries):
        add(page, category, name, rectangle, caption, alt, status)


add(1, "brand", "perfect-engineering-white-wordmark", (22, 74, 314, 155),
    "Perfect Engineering cover wordmark", "Perfect Engineering", "company-brand")
add(1, "hero", "industrial-storage-tank-cover", (6, 156, 330, 470),
    "Industrial storage tanks from the company profile cover",
    "Steel storage tanks with exterior platforms and pipework under a blue sky", "rights-pending")
add(2, "brand", "perfect-engineering-wordmark", (18, 417, 202, 467),
    "Perfect Engineering company profile logo", "Perfect Engineering", "company-brand")
add(2, "about", "refinery-at-dusk", (6, 257, 330, 410),
    "Refinery panorama from the company profile overview",
    "Illuminated refinery columns and pipework at dusk", "rights-pending")
add(14, "about", "storage-tanks-at-sunset", (6, 293, 330, 470),
    "Storage tank background from the company profile back cover",
    "Two large storage tanks viewed from below at sunset", "rights-pending")

series(4, "equipment", [
    (30, 42, 102, 93), (133, 42, 205, 93), (240, 42, 311, 93),
    (30, 125, 102, 176), (133, 125, 205, 176), (240, 125, 311, 176),
    (30, 209, 102, 259), (133, 209, 205, 259),
], [
    ("rectifier-welding-machine", "Rectifier welding machine", "Blue rectifier welding machine with control panel"),
    ("welding-machines", "Welding machines", "Yellow welding unit with leads and accessories"),
    ("gas-cutting-torch", "Gas cutting torch", "Gas cutting torch kit with regulators and hose"),
    ("hand-drill-machine", "Hand drill machine", "Yellow handheld electric drill"),
    ("magnetic-drill-machine", "Magnetic drill machine", "Portable magnetic-base drill"),
    ("bench-drill-machine", "Bench drill machine", "Green bench drill press"),
    ("pug-cutting-machine", "Pug cutting machine", "Yellow rail-guided plate cutting machine"),
    ("plate-rolling-machine", "20 mm plate rolling machine", "Industrial plate rolling machine with three rollers"),
], "brochure-labeled")

series(5, "services", [
    (45, 51, 147, 104), (193, 51, 296, 104),
    (45, 155, 147, 209), (193, 155, 296, 209),
    (45, 260, 147, 313), (193, 260, 296, 313),
    (45, 364, 147, 417), (193, 364, 296, 417),
], [
    ("bulk-molasses-storage-tank", "Bulk molasses storage tank fabrication", "Large cylindrical steel tank beside a grassy slope"),
    ("ms-structure-fabrication", "MS structure fabrication and erection", "Rows of structural steel components laid out at a yard"),
    ("liquefaction-equipment-and-piping", "Liquefaction section equipment erection and piping", "Liquefaction equipment surrounded by steel framing and process pipes"),
    ("stainless-fermentation-tanks", "SS fermentation tank fabrication and erection", "Two cylindrical stainless steel fermentation tanks"),
    ("distillery-process-structure", "Distillation, evaporation and MSDH section works", "Steel framing supporting distillery process equipment"),
    ("receiver-storage-tank", "MS receiver and storage tank fabrication", "A cylindrical steel tank under fabrication"),
    ("ethanol-receiver-and-storage", "Ethanol receiver and storage tank fabrication", "Small cylindrical receiver and storage tanks on a concrete pad"),
    ("dryer-and-accessories", "Dryer and accessories erection", "Dryer equipment and ductwork within a steel structure"),
], "brochure-labeled")

series(6, "services", [(21, 73, 316, 222), (21, 288, 316, 437)], [
    ("sugar-house-equipment", "Sugar industry works", "Sugar house machinery and steel platform structures inside a factory"),
    ("thermic-fluid-heater", "Boiler equipment works", "Orange thermic fluid equipment connected to a blue assembly"),
], "brochure-labeled")

series(7, "projects", [
    (45, 51, 147, 104), (193, 51, 296, 104),
    (45, 155, 147, 209), (193, 159, 297, 209),
    (45, 260, 147, 313), (193, 260, 296, 313),
], [
    ("sahyadri-sahkari-sakhar-karkhana", "Photograph printed with the Sahyadri site listing", "Wide view of industrial buildings and stacks from the brochure"),
    ("dr-patangrao-kadam-sonhira-sskl", "Dr. Patangrao Kadam Sonhira SSKL", "Aerial view of the Sonhira SSKL facility and surrounding fields"),
    ("vitthalrao-shinde-sahkari-sakhar-karkhana", "Vitthalrao Shinde Sahkari Sakhar Karkhana", "Industrial buildings and stacks at the Vitthalrao Shinde facility"),
    ("dalmia-bharat-sugar", "Dalmia Bharat Sugar", "Process structures and tank at the listed Dalmia Bharat Sugar site"),
    ("modi-biotek", "Modi Biotek", "Industrial buildings at the listed Modi Biotek site"),
    ("pancarbo-biofuels", "Pancarbo Biofuels", "Aerial view of the listed Pancarbo Biofuels site with rows of tanks"),
], "name-review-pending")

series(9, "projects", [
    (40, 51, 141, 104), (188, 51, 290, 104),
    (40, 155, 141, 209), (188, 155, 290, 209),
    (40, 260, 141, 313), (188, 260, 290, 313),
    (45, 365, 147, 417), (193, 365, 295, 417),
], [
    ("kamakhya-biofuels", "Photograph printed with the Kamakhya site listing", "Wide view of industrial buildings and stacks from the brochure"),
    ("vrudheshwar-sahkari-sakhar-karkhana", "Vrudheshwar Sahkari Sakhar Karkhana", "Illuminated plant structures at the listed Vrudheshwar site"),
    ("yashraj-ethanol-processing-plant", "Yashraj Ethanol Processing Plant", "Blue industrial building at the listed Yashraj Ethanol site"),
    ("ytt-industries", "YTT Industries Pvt. Ltd.", "Blue steel process structure at the listed YTT Industries site"),
    ("himalayan-distillery", "Himalayan Distillery Limited", "Multi-level process structure at the listed Himalayan Distillery site"),
    ("vinati-organics", "Vinati Organics", "Wide view of the Vinati Organics industrial site"),
    ("veeral-organics", "Veeral Organics", "Large curved ductwork at the listed Veeral Organics site"),
    ("deepak-novachem", "Deepak Novachem", "Thermic fluid heater photographed at the listed Deepak Novachem site"),
], "name-review-pending")

series(8, "clients", [(24,54,110,89), (125,49,213,89), (226,50,314,89),
                      (74,103,161,141), (175,103,263,141)], [
    ("mojj-engineering-systems", "Mojj Engineering Systems Ltd.", "Mojj Engineering Systems Ltd. logo"),
    ("adani-wilmar", "Adani Wilmar", "Adani Wilmar logo shown in the company profile"),
    ("chintamani-engineers", "Chintamani Engineers, Chikhali Pune", "Chintamani Engineers logo"),
    ("unverified-client-mark", "Unidentified client mark", "Unidentified red client mark from the brochure"),
    ("urjatherm", "Urjatherm", "Urjatherm logo"),
], "rights-pending")

series(8, "gallery", [(23,210,162,296), (175,210,313,296), (23,309,162,396), (175,309,313,396)], [
    ("steel-tank-with-guardrail", "Steel tank with perimeter guardrail", "Circular steel tank shell with a guardrail along the top"),
    ("storage-tank-construction", "Storage tank under construction", "Wide industrial site with a steel storage tank and site materials"),
    ("paired-tank-shells", "Paired steel tank shells", "Two cylindrical steel tanks beside an open steel framework"),
    ("process-piping-assembly", "Process piping assembly", "Parallel process pipes and valves under steel roof framing"),
], "unattributed")

grid = [(23,49,162,136), (175,49,313,136), (23,149,162,235), (175,149,313,235),
        (23,248,162,434), (175,248,313,434)]
series(10, "gallery", grid, [
    ("process-pipework-and-access", "Process pipework and access framing", "Process equipment and piping next to blue access structures"),
    ("multi-bay-steel-frame", "Multi-bay industrial steel frame", "Industrial steel frames rising above the surrounding site"),
    ("structural-steel-members", "Structural steel members at a fabrication yard", "Parallel rows of orange steel beams in a fabrication yard"),
    ("process-vessels-and-piping", "Process vessels and piping", "Polished vertical vessels connected by field pipework"),
    ("night-equipment-lift", "Equipment lift at night", "Crane lifting a vertical process column at a night worksite"),
    ("tank-roof-lift", "Tank roof lift", "Crane lifting a circular roof plate above a steel tank"),
], "unattributed")
series(11, "gallery", grid, [
    ("valves-and-process-lines", "Valves and process lines", "Rows of vertical process pipework and blue valves"),
    ("industrial-building-frame", "Steel frame inside an industrial building", "Blue roof steelwork and exposed columns within an industrial building"),
    ("structural-steel-welding", "Structural steel welding", "Welding sparks over laid-out steel members"),
    ("tank-assembly-lift", "Tank assembly lift", "Crane lifting a circular component at a tank construction site"),
    ("cylindrical-tank-fabrication", "Cylindrical tank fabrication", "Tall cylindrical steel tank shell under fabrication"),
    ("vessel-support-frame", "Vessel and support frame", "Tall cylindrical vessel enclosed in a steel support frame"),
], "unattributed")
series(12, "gallery", [(23,49,162,231), (175,49,313,231), (23,253,162,434), (175,253,313,434)], [
    ("crane-assisted-steel-erection", "Crane-assisted steel erection", "Crane working beside a multi-storey industrial steel structure"),
    ("vertical-column-installation", "Vertical column installation", "Mobile crane lifting a tall vertical process column"),
    ("equipment-module-lift", "Equipment module lift", "Crane lifting a steel module above a larger enclosure"),
    ("hopper-support-structure", "Hopper support structure", "Industrial hopper within a braced steel structure"),
], "unattributed")
series(13, "gallery", [(23,49,162,432), (175,49,313,432)], [
    ("braced-steel-tower", "Braced steel tower", "Upward view of industrial steel columns and cross-bracing"),
    ("steel-access-platforms", "Steel access platforms", "Industrial tower with access platforms and exterior steel stairs"),
], "unattributed")


def prepare_wordmark(crop, white):
    rgba = crop.convert("RGBA")
    edited = []
    for red, green, blue, _ in rgba.getdata():
        if white:
            alpha = max(0, min(255, round((min(red, green) - 105) * 1.85)))
            edited.append((255, 255, 255, alpha))
        else:
            chroma = max(red, green, blue) - min(red, green, blue)
            alpha = max(0, min(255, round(max(chroma - 11, 226 - max(red, green, blue)) * 5)))
            edited.append((red, green, blue, alpha))
    rgba.putdata(edited)
    return rgba


def save_icon(wordmark):
    icon = wordmark.crop((2, 2, 155, wordmark.height - 2))
    if bounds := icon.getbbox():
        icon = icon.crop(bounds)
    icon.thumbnail((54, 54), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (64, 64), "white")
    canvas.alpha_composite(icon, ((64 - icon.width) // 2, (64 - icon.height) // 2))
    canvas.save(ROOT / "public/images/brand/perfect-engineering-icon.png", optimize=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    args = parser.parse_args()
    records = {}
    with fitz.open(args.pdf) as pdf:
        if len(pdf) != 14:
            parser.error("Expected the 14-page Perfect Engineering profile")
        pages = {}
        for page, category, name, bounds, caption, alt, status in CROPS:
            if name == "unverified-client-mark":
                status = "identity-and-rights-pending"
            if name in {"sahyadri-sahkari-sakhar-karkhana", "kamakhya-biofuels"}:
                status = "duplicate-brochure-photo-attribution-pending"
            if page not in pages:
                (reference, *extra) = pdf[page - 1].get_image_info(xrefs=True)
                if extra:
                    raise ValueError(f"Page {page} contains more than one embedded image")
                original = pdf.extract_image(reference["xref"])
                pages[page] = Image.open(io.BytesIO(original["image"])).convert("RGB")
            source = pages[page]
            rectangle = tuple(round(value * source.size[index % 2] / REFERENCE_SIZE[index % 2])
                              for index, value in enumerate(bounds))
            crop = source.crop(rectangle)
            original_dir = ROOT / "assets" / "originals" / category
            original_dir.mkdir(parents=True, exist_ok=True)
            crop.save(original_dir / f"{name}.png", optimize=True)
            display = prepare_wordmark(crop, "white-wordmark" in name) if category == "brand" else crop
            # The unidentified mark remains in the source archive only.
            filename = None
            if name != "unverified-client-mark":
                filename = f"/images/{category}/{name}.webp"
                path = ROOT / "public" / filename.lstrip("/")
                path.parent.mkdir(parents=True, exist_ok=True)
                display.save(path, "WEBP", quality=88 if category == "hero" else 84,
                             lossless=category in {"brand", "clients", "equipment"}, method=6)
                if name == "perfect-engineering-wordmark":
                    save_icon(display)
            records[name] = {
                "filename": filename, "original": f"assets/originals/{category}/{name}.png",
                "sourcePage": page, "category": category, "caption": caption, "alt": alt,
                "width": crop.width, "height": crop.height, "verificationStatus": status,
            }
    (ROOT / "src" / "data" / "image-manifest.json").write_text(
        json.dumps(records, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
