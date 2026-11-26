=== Dhivehi Comment ===
Contributors: rifau, hellorain
Tags: comments, dhivehi, thaana, keyboard, typography
Requires at least: 6.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.0.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Type Dhivehi comments with a phonetic keyboard and a locally hosted Thaana font.

== Description ==
Dhivehi Comment adds a phonetic Dhivehi keyboard to the standard WordPress comment field. Type using Latin keys to enter Thaana characters.

The plugin also applies the bundled Noto Sans Thaana font to the comments area. The font and keyboard are served from your site; the plugin makes no external requests.

= Dhivehi Comment Pro =
[Dhivehi Comment Pro](https://hellorain.dev/projects/hello-rain-dhivehi-comment-pro) adds:

* **Custom Thaana font upload** - upload your own TTF, OTF, WOFF or WOFF2 font, or switch back to the bundled Noto Sans Thaana at any time.
* **Maximum comment length** - set a character limit. The submit button is disabled in the browser when the limit is reached, and the limit is also enforced on the server for standard submissions and the REST API.
* **Hide email and website fields** - remove the email and website fields from the comment form for logged-out visitors.
* **Dhivehi typing in the name field** - the commenter name field also switches to Thaana and right-to-left.
* **Licensing and updates** - account, license, trials and updates managed under Settings > Dhivehi Comment.

[Get Dhivehi Comment Pro](https://hellorain.dev/projects/hello-rain-dhivehi-comment-pro)

== Installation ==
1. Install the plugin from the Plugins screen in WordPress, or upload the `dhivehi-comment` folder to `/wp-content/plugins/`.
2. Activate Dhivehi Comment from the Plugins menu.
3. Open a post or page with comments enabled and type in the comment field.

== Frequently Asked Questions ==
= Does it load fonts from an external service? =
No. The font file is bundled with the plugin.

= Does it work with every comment form? =
The keyboard requires a standard comment textarea with the ID `comment`. Custom comment forms may not be supported.

= What is the difference between the free and Pro versions? =
The free version includes the phonetic Dhivehi keyboard for the comment field, a right-to-left comment field and the bundled Noto Sans Thaana font. Pro adds custom font uploads, a maximum comment length, the option to hide the email and website fields, and Dhivehi typing in the name field. See [Dhivehi Comment Pro](https://hellorain.dev/projects/hello-rain-dhivehi-comment-pro).

== Screenshots ==
1. Typing Dhivehi in the standard WordPress comment form.

== Changelog ==
= 1.0.1 =
* Renamed the plugin to Dhivehi Comment.
* Changed the text domain to `dhivehi-comment` to match the plugin slug.
* Added Hello Rain as author.
* Readme: added screenshot and Pro version details.

= 1.0.0 =
* Initial release

== Upgrade Notice ==
= 1.0.1 =
Plugin renamed to Dhivehi Comment. No functional changes.

== Credits ==
Noto Sans Thaana, Copyright 2022 The Noto Project Authors, is licensed under the SIL Open Font License 1.1. The license is included in `assets/fonts/OFL.txt`. Source: https://github.com/notofonts/thaana and https://github.com/google/fonts/tree/main/ofl/notosansthaana.
