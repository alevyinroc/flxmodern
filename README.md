# flxmodern — Hugo theme

Modern theme for flxsql.com. Clean, responsive Hugo theme with light/dark modes, simple typography, hierarchical navigation, a sidebar with table of contents, author pages, and Disqus support.

See [flxtheme.md](flxtheme.md) for the full feature and file reference.

## Installing the theme

Place the theme in your site's `themes/flxmodern` directory, or add it as a git submodule, then set `theme = "flxmodern"` in your site config. If Hugo can't find the theme when using a symlink, copy the theme into your site's `themes/` folder instead.

## Configuration

```toml
theme = "flxmodern"
locale = "en-us"

[params]
  # default color scheme: "light" or "dark"; visitors can toggle in the browser
  colorMode = "light"
  # number of recent posts shown in the sidebar (default 5)
  # recentPosts = 5
  # placeholder text in the sidebar search box (default "Site Search")
  # searchPlaceholder = "Site Search"
  # date format, written as Go's reference date (default "January 2, 2006")
  # dateformat = "January 2, 2006"
  # Google Fonts stylesheet, and which of its families to use. bodyFont defaults
  # to the first family in the link; headingFont defaults to the body font.
  # googleFontsLink = "https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Merriweather:wght@700&display=swap"
  # bodyFont = "Inter"
  # headingFont = "Merriweather"

[pagination]
  pagerSize = 10

[taxonomies]
  category = "categories"
  tag = "tags"
  author = "authors"

# enables automatic heading IDs (needed for heading anchor links)
[markup.goldmark.parser.heading]
  autoHeadingID = true
```

### Menus

Menus are hierarchical. A menu entry named `Categories` gets a category dropdown.

```toml
[[menu.main]]
  name = "Home"
  url = "/"
  weight = 1

[[menu.main]]
  name = "Categories"
  url = "/categories/"
  weight = 2
```

### Authors

Create author profiles under `content/authors/`. Posts reference them with the `authors` front matter field.

### Comments (Disqus)

Comments appear on posts in the `posts` section, or on any page with `comments: true` in its front matter. Set your shortname under `[params]`:

```toml
[params]
  disqusShortname = "your_shortname"
```

The theme only renders comments when `params.disqusShortname` is set. Hugo's built-in Disqus template reads its own setting, so also set it there if comments don't load:

```toml
[services.disqus]
  shortname = "your_shortname"
```

## Embeds

To embed responsive iframes or videos, wrap the embed in `.embed-responsive`. This keeps a 16:9 aspect ratio and constrains the embed to the post column width:

```html
<div class="embed-responsive">
  <iframe src="https://www.youtube.com/embed/VIDEO_ID" allowfullscreen></iframe>
</div>
```

Standalone `<iframe>` and `<video>` elements are also constrained by the theme's CSS as a fallback.

## Fonts and assets

The theme ships self-contained CSS and a small JS file for the color toggle and TOC. To use self-hosted fonts, add them to `static/fonts/` and update the `head` partial to preload them.

## Preview

```sh
hugo server -s exampleSite -D --disableFastRender
```
