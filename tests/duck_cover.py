"""Run from repository root. WebKit at 1024 by 665 with touch enabled, plus keyboard access."""
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 with p.webkit.launch() as b:
  page=b.new_page(viewport={'width':1024,'height':665},has_touch=True,locale='zh-HK')
  page.goto((Path.cwd()/'docs/apps/ducklings/index.html').as_uri())
  for target in (0,1):
   for event in ['Enter','Space','tap']:
    page.locator(f'button[data-act=lidD][data-n="{target}"]').tap()
    cover=page.locator('.lidD')
    assert cover.count()==1
    if event=='tap':cover.tap()
    else:cover.press(event)
    assert cover.count()==0 and page.locator('.birdD').count()==8
    print(target,event,'OK')

