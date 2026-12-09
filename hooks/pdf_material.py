import re

from mkdocs.plugins import event_priority


@event_priority(1000)
def on_page_markdown(markdown, page, config, files):
    """Activa el PDF per defecte al material guia
    i als articles de la biblioteca científica.

    Un valor pdf explícit al front matter té prioritat.
    """
    path = page.file.src_path

    is_material = path.startswith("material/")
    is_article = bool(
        re.fullmatch(r"biblioteca/ud\d+/article\d+/index\.md", path)
    )

    if (is_material or is_article) and "pdf" not in page.meta:
        page.meta["pdf"] = True

    return markdown
