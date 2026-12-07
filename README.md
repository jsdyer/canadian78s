# [Canadian 78s](https://coolcode.ca/canadian78s/)

Browse early Canadian recordings by release year, performer, composer or label. Pick a record and listen at Library and Archives Canada.

<!-- coolcode:guide -->
Search by title, performer, composer, label or release year. Surprise me chooses another matching record. Listen in the Library and Archives Canada viewer or try changing the speed of an illustrated disc.
<!-- /coolcode:guide -->

## Selection and rights

[Library and Archives Canada](https://www.canada.ca/en/library-archives/collection/research-help/arts-culture/gramophone-phonograph.html) provides the historic catalogue metadata. We selected varied performers from several result pages per decade when available, plus Canadian and French-language title searches. We favoured records with composer and label details. We omitted several labels associated with cylinders. The catalogue includes multiple formats and speeds, releases outside Canada, historic titles and later releases. No claim about exact speed, nationality or a complete discography follows from inclusion.

A viewer with an MP3 entry counts as audio listed. An image file counts as image listed. We do not check every playback request. Recordings, label scans and compositions have separate rights. We neither copy nor stream these files. Visitors follow archive links under the archive’s terms. The speed exercise is a silent mathematical illustration.

## Expand or customize

Edit web/data/settings.json for the starting OCLC id, suggested searches or opening speed. Keep the nominal reference at 78 for this lesson. Add or revise a Library and Archives Canada results URL and its selected OCLC ids in scripts/selection.json. Verify the item, year, performer and archive viewer and enter the actual review date. Install beautifulsoup4 for re-import only and run `python3 scripts/import_records.py`. For a saved import use `--folder DIR` with results files named by page key and reader HTML under readers/ID. If catalogue pages move, locate the selected ids again before refreshing. Review the resulting web/data/records.json and rights notes. No automatic media imports or scheduled crawls.

## Build, test and publish

Use Python 3.12 and Node 24. The ordinary build requires no network. Install browser test support once with `python3 -m pip install -r tests/browser-requirements.txt` and `python3 -m playwright install chromium`.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

Commit the reviewed inputs, source, tests, tool.json and this guide. Push main with GitHub Pages set to GitHub Actions. Verify the published link and source dates. In the CoolCode hub follow docs/tool-lifecycle.md, import the guide with `python3 scripts/sync_guides.py --with-manifests --tool canadian78s`, regenerate README and check the catalogue, Worker and watchdog registrations. Assets stay project-relative. The final build adds the shared search navigation.

## Privacy

The browser downloads the same records for every search. The shared counter receives aggregate tool events. Following a link opens its destination. Review the selections in any link you choose to share.
