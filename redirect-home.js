// Old home page address ("oriya table.html") -> "/", keeping ?section=... and #anchors.
location.replace('/' + location.search + location.hash);
