import { getLanguage } from "obsidian";

// Original Chinese text is the source key and fallback for older Obsidian versions.
// Use named placeholders to keep user content separate from UI translations.
const messages = {
  "启动时打开首页": {
    "ja": "起動時にホームを開く",
    "en": "Open home on startup"
  },
  "Obsidian 启动完成后自动打开首页看板。": {
    "ja": "Obsidianの起動後にホームダッシュボードを自動表示します。",
    "en": "Automatically open the home dashboard when Obsidian starts."
  },
  "在新标签页中打开": {
    "ja": "新しいタブで開く",
    "en": "Open in a new tab"
  },
  "关闭后，打开首页会复用当前标签页。": {
    "ja": "オフにすると、現在のタブでホームを開きます。",
    "en": "When disabled, reuse the current tab."
  },
  "网格布局": {
    "ja": "グリッドレイアウト",
    "en": "Grid layout"
  },
  "行高": {
    "ja": "行の高さ",
    "en": "Row height"
  },
  "组件高度以“行”为单位，这里决定一行多少像素。": {
    "ja": "ウィジェットの高さを指定する1行あたりのピクセル数です。",
    "en": "Height of one grid row in pixels."
  },
  "间距": {
    "ja": "間隔",
    "en": "Gap"
  },
  "组件之间的间隔（像素）。": {
    "ja": "ウィジェット間の間隔（ピクセル）。",
    "en": "Spacing between widgets in pixels."
  },
  "内容最大宽度": {
    "ja": "コンテンツの最大幅",
    "en": "Maximum content width"
  },
  "像素；0 表示铺满窗口。": {
    "ja": "ピクセル単位。0はウィンドウ全幅です。",
    "en": "In pixels; 0 fills the window."
  },
  "始终显示页面标签栏": {
    "ja": "ページタブを常に表示",
    "en": "Always show page tabs"
  },
  "关闭后，只有多个页面或处于编辑模式时才显示。标签栏末尾的“+”可直接新建页面。": {
    "ja": "オフにすると、複数ページがある場合または編集モードでのみ表示します。末尾の「+」でページを追加できます。",
    "en": "When disabled, show tabs only for multiple pages or in edit mode. Use + to add a page."
  },
  "页面": {
    "ja": "ページ",
    "en": "Pages"
  },
  "可以创建多个首页（例如“工作”“生活”），在首页顶部的标签栏切换。组件的添加、排序、尺寸与配置请在首页中点击“编辑布局”完成。": {
    "ja": "複数のホーム（例：仕事、生活）を作成し、上部のタブで切り替えられます。ウィジェットの追加・並べ替え・サイズ変更・設定はホームのレイアウト編集から行います。",
    "en": "Create multiple home pages (e.g. work and life) and switch via the tabs. Use Edit layout on the home page to add, reorder, resize or configure widgets."
  },
  "重命名": {
    "ja": "名前を変更",
    "en": "Rename"
  },
  "重命名页面": {
    "ja": "ページ名を変更",
    "en": "Rename page"
  },
  "复制": {
    "ja": "複製",
    "en": "Duplicate"
  },
  "删除": {
    "ja": "削除",
    "en": "Delete"
  },
  "删除页面": {
    "ja": "ページを削除",
    "en": "Delete page"
  },
  "＋ 新建空白页面": {
    "ja": "＋ 空白ページを作成",
    "en": "+ New blank page"
  },
  "新建页面": {
    "ja": "ページを作成",
    "en": "New page"
  },
  "页面名称": {
    "ja": "ページ名",
    "en": "Page name"
  },
  "＋ 新建默认布局页面": {
    "ja": "＋ 標準レイアウトのページを作成",
    "en": "+ New default-layout page"
  },
  "首页": {
    "ja": "ホーム",
    "en": "Home"
  },
  "自定义组件": {
    "ja": "カスタムウィジェット",
    "en": "Custom widgets"
  },
  "自定义组件目录": {
    "ja": "カスタムウィジェットのフォルダ",
    "en": "Custom widgets folder"
  },
  "放置自定义组件 JavaScript (.js) 脚本的库内目录。保存修改即自动生效并支持热重载。": {
    "ja": "カスタムウィジェットのJavaScript（.js）を配置する保管庫内のフォルダです。保存した変更は自動で反映されます。",
    "en": "Vault folder for custom widget JavaScript (.js) scripts. Saved changes are automatically hot-reloaded."
  },
  "新组件自动加入首页": {
    "ja": "新規ウィジェットをホームに自動追加",
    "en": "Automatically add new widgets to home"
  },
  "在组件目录里新建的脚本第一次加载成功时，自动放到当前首页。之后删掉卡片、再修改脚本不会重新加入。": {
    "ja": "新しいスクリプトの初回読み込み時に現在のホームへ追加します。カードを削除した後にスクリプトを編集しても再追加されません。",
    "en": "Add new scripts to the current home on first successful load. Editing a script after deleting its card will not re-add it."
  },
  "组件开发与注册": {
    "ja": "ウィジェットの開発と登録",
    "en": "Widget development and registration"
  },
  "直接粘贴代码创建组件、生成示例模板文件，或重新扫描加载已修改的脚本。": {
    "ja": "コードを貼り付けてウィジェットを作成するか、サンプルテンプレートを生成するか、変更されたスクリプトを再読み込みします。",
    "en": "Paste code to create a widget, generate a demo template, or rescan modified scripts."
  },
  "📋 粘贴代码新建组件": {
    "ja": "コードを貼り付けて作成",
    "en": "Paste code to create widget"
  },
  "📄 生成示例模板": {
    "ja": "サンプルテンプレートを生成",
    "en": "Generate demo template"
  },
  "🔄 重新扫描加载": {
    "ja": "再スキャンして読み込む",
    "en": "Rescan and reload"
  },
  "已安装的自定义组件": {
    "ja": "インストール済みカスタムウィジェット",
    "en": "Installed custom widgets"
  },
  "暂无已加载的自定义组件": {
    "ja": "読み込み済みウィジェットはありません",
    "en": "No custom widgets loaded"
  },
  "未在自定义组件目录中检测到已注册的 JavaScript 组件。可通过上方按钮粘贴代码或生成示例模板。": {
    "ja": "登録済みのJavaScriptウィジェットが見つかりません。上のボタンからコードを貼り付けるか、サンプルを生成できます。",
    "en": "No registered JavaScript widgets were found. Paste code or generate a template using the buttons above."
  },
  "📄 打开代码": {
    "ja": "コードを開く",
    "en": "Open code"
  },
  "🗑️ 删除": {
    "ja": "削除",
    "en": "Delete"
  },
  "备份与迁移": {
    "ja": "バックアップと移行",
    "en": "Backup and migration"
  },
  "导出布局": {
    "ja": "レイアウトをエクスポート",
    "en": "Export layout"
  },
  "把所有页面与组件配置复制为 JSON。": {
    "ja": "すべてのページとウィジェット設定をJSON形式でコピーします。",
    "en": "Copy all pages and widget settings as JSON."
  },
  "复制到剪贴板": {
    "ja": "クリップボードにコピー",
    "en": "Copy to clipboard"
  },
  "布局 JSON 已复制": {
    "ja": "レイアウトのJSONをコピーしました",
    "en": "Layout JSON copied"
  },
  "导入布局": {
    "ja": "レイアウトをインポート",
    "en": "Import layout"
  },
  "粘贴之前导出的 JSON；导入的页面会追加到现有页面之后。": {
    "ja": "エクスポートしたJSONを貼り付けます。インポートしたページは既存ページの後に追加されます。",
    "en": "Paste previously exported JSON. Imported pages are appended to existing pages."
  },
  "粘贴导入": {
    "ja": "貼り付けてインポート",
    "en": "Paste to import"
  },
  "没有可导入的页面": {
    "ja": "インポート可能なページがありません",
    "en": "No pages to import"
  },
  "重置为默认布局": {
    "ja": "標準レイアウトにリセット",
    "en": "Reset to default layout"
  },
  "删除所有页面并重新生成默认首页（习惯打卡等本地数据也会清除）。": {
    "ja": "すべてのページを削除して標準ホームを再作成します（習慣記録などのローカルデータも削除されます）。",
    "en": "Delete all pages and recreate the default home (local data such as habit records will also be cleared)."
  },
  "重置": {
    "ja": "リセット",
    "en": "Reset"
  },
  "重置布局": {
    "ja": "レイアウトをリセット",
    "en": "Reset layout"
  },
  "确定删除所有页面并恢复默认首页？此操作不可撤销。": {
    "ja": "すべてのページを削除し、標準ホームに戻しますか？この操作は取り消せません。",
    "en": "Delete all pages and restore the default home? This cannot be undone."
  },
  "导入布局 JSON": {
    "ja": "レイアウトJSONをインポート",
    "en": "Import layout JSON"
  },
  "在此粘贴 JSON": {
    "ja": "ここにJSONを貼り付け",
    "en": "Paste JSON here"
  },
  "取消": {
    "ja": "キャンセル",
    "en": "Cancel"
  },
  "导入": {
    "ja": "インポート",
    "en": "Import"
  },
  "打开首页": {
    "ja": "ホームを開く",
    "en": "Open home"
  },
  "编辑首页布局": {
    "ja": "ホームのレイアウトを編集",
    "en": "Edit home layout"
  },
  "切换到下一个首页页面": {
    "ja": "次のホームページへ切り替える",
    "en": "Switch to next home page"
  },
  "把「待办与日程 / 批注与复习 / 微信收件」加入当前首页": {
    "ja": "タスクと予定・注釈と復習・WeChat受信箱をホームに追加",
    "en": "Add tasks, annotations and WeChat inbox to current home"
  },
  "粘贴代码新建自定义组件": {
    "ja": "コードを貼り付けてカスタムウィジェットを作成",
    "en": "Paste code to create custom widget"
  },
  "删除自定义组件": {
    "ja": "カスタムウィジェットを削除",
    "en": "Delete custom widget"
  },
  "当前没有已载入的自定义组件": {
    "ja": "読み込み済みカスタムウィジェットはありません",
    "en": "No custom widgets are loaded"
  },
  "这三个组件已经在当前页上了": {
    "ja": "3つのウィジェットはすでに現在のページにあります",
    "en": "All three widgets are already on this page"
  },
  " · 当前": {
    "ja": "・現在のページ",
    "en": " · Current"
  },
  "{count} 个组件{active}": {
    "ja": "{count} 個のウィジェット{active}",
    "en": "{count} widgets{active}"
  },
  "{name} 副本": {
    "ja": "{name} のコピー",
    "en": "{name} copy"
  },
  "确定删除页面“{name}”及其 {count} 个组件？": {
    "ja": "「{name}」とその {count} 個のウィジェットを削除しますか？",
    "en": "Delete page “{name}” and its {count} widgets?"
  },
  "Home Pages: 已成功载入 {count} 个自定义组件": {
    "ja": "Home Pages: {count} 個のカスタムウィジェットを読み込みました",
    "en": "Home Pages: Loaded {count} custom widgets"
  },
  "标识: {kind} | 文件: {file}": {
    "ja": "ID: {kind} | ファイル: {file}",
    "en": "ID: {kind} | File: {file}"
  },
  "未找到文件：{file}": {
    "ja": "ファイルが見つかりません: {file}",
    "en": "File not found: {file}"
  },
  "导入页面 {index}": {
    "ja": "インポートしたページ {index}",
    "en": "Imported page {index}"
  },
  "已导入 {count} 个页面": {
    "ja": "{count} ページをインポートしました",
    "en": "Imported {count} pages"
  },
  "导入失败：{error}": {
    "ja": "インポートに失敗しました: {error}",
    "en": "Import failed: {error}"
  },
  "已加入 {count} 个组件，可在“编辑布局”里调整位置": {
    "ja": "{count} 個のウィジェットを追加しました。レイアウト編集で位置を調整できます。",
    "en": "Added {count} widgets. Use Edit layout to adjust their positions."
  },
  "等待插件": {
    "ja": "プラグイン待機中",
    "en": "Waiting for plugin"
  },
  "组件渲染失败，请检查配置": {
    "ja": "ウィジェットの表示に失敗しました。設定を確認してください。",
    "en": "Widget rendering failed. Check its settings."
  },
  "刷新": {
    "ja": "更新",
    "en": "Refresh"
  },
  "编辑布局": {
    "ja": "レイアウトを編集",
    "en": "Edit layout"
  },
  "插件设置": {
    "ja": "プラグイン設定",
    "en": "Plugin settings"
  },
  "拖动标签调整页面顺序": {
    "ja": "タブをドラッグして並べ替え",
    "en": "Drag tabs to reorder pages"
  },
  "拖动卡片标题或页面标签调整顺序，拖右下角手柄调整尺寸（均支持触屏）；齿轮配置内容。": {
    "ja": "カードのタイトルやタブをドラッグして並べ替え、右下のハンドルでサイズ変更します（タッチ対応）。歯車で設定します。",
    "en": "Drag card titles or page tabs to reorder; drag the bottom-right handle to resize (touch supported). Use the gear to configure."
  },
  "添加组件": {
    "ja": "ウィジェットを追加",
    "en": "Add widget"
  },
  "直接粘贴代码注册并添加新组件": {
    "ja": "コードを貼り付けてウィジェットを登録・追加",
    "en": "Paste code to register and add a widget"
  },
  "粘贴组件": {
    "ja": "ウィジェットを貼り付け",
    "en": "Paste widget"
  },
  "完成": {
    "ja": "完了",
    "en": "Done"
  },
  "这个页面还没有组件": {
    "ja": "このページにはウィジェットがありません",
    "en": "This page has no widgets"
  },
  "拖动排序": {
    "ja": "ドラッグして並べ替え",
    "en": "Drag to reorder"
  },
  "拖动调整组件顺序": {
    "ja": "ドラッグしてウィジェットを並べ替え",
    "en": "Drag to reorder widgets"
  },
  "配置组件": {
    "ja": "ウィジェットを設定",
    "en": "Configure widget"
  },
  "拖动调整尺寸（方向键逐格调整）": {
    "ja": "ドラッグでサイズ変更（矢印キーで1マスずつ調整）",
    "en": "Drag to resize (arrow keys adjust by one cell)"
  },
  "拖动调整宽高": {
    "ja": "ドラッグして幅と高さを調整",
    "en": "Drag to resize"
  },
  "前移": {
    "ja": "前へ移動",
    "en": "Move earlier"
  },
  "后移": {
    "ja": "後へ移動",
    "en": "Move later"
  },
  "宽": {
    "ja": "幅",
    "en": "Width"
  },
  "高": {
    "ja": "高さ",
    "en": "Height"
  },
  "减小宽度": {
    "ja": "幅を縮める",
    "en": "Decrease width"
  },
  "增加宽度": {
    "ja": "幅を広げる",
    "en": "Increase width"
  },
  "减小高度": {
    "ja": "高さを縮める",
    "en": "Decrease height"
  },
  "增加高度": {
    "ja": "高さを増やす",
    "en": "Increase height"
  },
  "配置": {
    "ja": "設定",
    "en": "Configure"
  },
  "复制组件": {
    "ja": "ウィジェットを複製",
    "en": "Duplicate widget"
  },
  "删除组件": {
    "ja": "ウィジェットを削除",
    "en": "Delete widget"
  },
  "向左移动": {
    "ja": "左へ移動",
    "en": "Move left"
  },
  "向右移动": {
    "ja": "右へ移動",
    "en": "Move right"
  },
  "保存": {
    "ja": "保存",
    "en": "Save"
  },
  "标题": {
    "ja": "タイトル",
    "en": "Title"
  },
  "留空使用默认标题。": {
    "ja": "空欄の場合は既定のタイトルを使用します。",
    "en": "Leave blank to use the default title."
  },
  "宽度（列）": {
    "ja": "幅（列）",
    "en": "Width (columns)"
  },
  "高度（行）": {
    "ja": "高さ（行）",
    "en": "Height (rows)"
  },
  "行高可在插件设置中调整。": {
    "ja": "行の高さはプラグイン設定で変更できます。",
    "en": "Adjust row height in plugin settings."
  },
  "组件设置": {
    "ja": "ウィジェット設定",
    "en": "Widget settings"
  },
  "想使用自定义代码或脚本卡片？": {
    "ja": "カスタムコードやスクリプトを使いますか？",
    "en": "Want to use custom code or script cards?"
  },
  "＋ 粘贴代码新建组件": {
    "ja": "＋ コードを貼り付けて作成",
    "en": "+ Paste code to create widget"
  },
  "直接粘贴一段 JavaScript 脚本创建并加入当前首页": {
    "ja": "JavaScriptを貼り付けて作成し、現在のホームに追加します。",
    "en": "Paste JavaScript to create a widget and add it to the current home."
  },
  "自定义": {
    "ja": "カスタム",
    "en": "Custom"
  },
  "确定": {
    "ja": "OK",
    "en": "OK"
  },
  "lucide 图标名，例如 file-text / folder / star / calendar": {
    "ja": "Lucideアイコン名（例：file-text / folder / star / calendar）",
    "en": "Lucide icon name, e.g. file-text / folder / star / calendar"
  },
  "最近笔记": {
    "ja": "最近のノート",
    "en": "Recent notes"
  },
  "最近修改（或创建）的笔记列表，点击打开。": {
    "ja": "最近更新・作成したノートを一覧表示します。",
    "en": "List recently modified or created notes; click to open."
  },
  "还没有笔记": {
    "ja": "ノートがありません",
    "en": "No notes yet"
  },
  "显示条数": {
    "ja": "表示件数",
    "en": "Number to display"
  },
  "限定文件夹": {
    "ja": "対象フォルダ",
    "en": "Include folder"
  },
  "只显示该文件夹内的笔记，留空为全库。": {
    "ja": "指定フォルダ内のノートのみ表示します。空欄で保管庫全体。",
    "en": "Show notes in this folder only; blank means entire vault."
  },
  "排除文件夹": {
    "ja": "除外フォルダ",
    "en": "Exclude folders"
  },
  "一行一个文件夹路径。": {
    "ja": "1行につき1つのフォルダパス。",
    "en": "One folder path per line."
  },
  "排序依据": {
    "ja": "並べ替え基準",
    "en": "Sort by"
  },
  "最近修改": {
    "ja": "最近の更新",
    "en": "Recently modified"
  },
  "最近创建": {
    "ja": "最近の作成",
    "en": "Recently created"
  },
  "显示所在文件夹": {
    "ja": "所属フォルダを表示",
    "en": "Show containing folder"
  },
  "快捷入口": {
    "ja": "ショートカット",
    "en": "Quick access"
  },
  "置顶常用笔记、文件夹或任意文件的图标磁贴。": {
    "ja": "よく使うノート・フォルダ・ファイルをアイコンで固定表示します。",
    "en": "Pin frequently used notes, folders or files as icon tiles."
  },
  "点击右上角齿轮添加入口": {
    "ja": "右上の歯車からショートカットを追加",
    "en": "Use the gear to add shortcuts"
  },
  "每行列数": {
    "ja": "1行の列数",
    "en": "Columns per row"
  },
  "入口列表": {
    "ja": "ショートカット一覧",
    "en": "Shortcuts"
  },
  "上移": {
    "ja": "上へ移動",
    "en": "Move up"
  },
  "下移": {
    "ja": "下へ移動",
    "en": "Move down"
  },
  "路径": {
    "ja": "パス",
    "en": "Path"
  },
  "笔记 / 文件夹 / 任意文件": {
    "ja": "ノート / フォルダ / ファイル",
    "en": "Note / folder / file"
  },
  "显示名称": {
    "ja": "表示名",
    "en": "Display name"
  },
  "留空使用文件名。": {
    "ja": "空欄の場合はファイル名を使用します。",
    "en": "Leave blank to use filename."
  },
  "图标": {
    "ja": "アイコン",
    "en": "Icon"
  },
  "＋ 添加入口": {
    "ja": "＋ ショートカットを追加",
    "en": "+ Add shortcut"
  },
  "倒计时": {
    "ja": "カウントダウン",
    "en": "Countdown"
  },
  "距离目标日还有多少天，或纪念日已过去多少天。": {
    "ja": "目標日まで、または記念日からの日数を表示します。",
    "en": "Days until a target date or since an anniversary."
  },
  "未设置目标日": {
    "ja": "目標日が未設定です",
    "en": "No target date set"
  },
  "点击右上角齿轮设置目标日期": {
    "ja": "右上の歯車から目標日を設定",
    "en": "Use the gear to set the target date"
  },
  "天": {
    "ja": "日",
    "en": "days"
  },
  "已过去": {
    "ja": "経過",
    "en": "Elapsed"
  },
  "已逾期": {
    "ja": "期限超過",
    "en": "Overdue"
  },
  "就是今天": {
    "ja": "今日です",
    "en": "Today"
  },
  "距目标还有": {
    "ja": "目標日まで",
    "en": "Until target"
  },
  "目标日期": {
    "ja": "目標日",
    "en": "Target date"
  },
  "计时方向": {
    "ja": "カウント方向",
    "en": "Counting direction"
  },
  "倒计时（还有 N 天）": {
    "ja": "カウントダウン（残りN日）",
    "en": "Countdown (N days left)"
  },
  "正计时（已过去 N 天）": {
    "ja": "カウントアップ（経過N日）",
    "en": "Count up (N days elapsed)"
  },
  "备注": {
    "ja": "備考",
    "en": "Note"
  },
  "显示在数字下方的一句话。": {
    "ja": "数字の下に表示する一文です。",
    "en": "A short line below the number."
  },
  "笔记嵌入": {
    "ja": "ノートの埋め込み",
    "en": "Note embed"
  },
  "把任意笔记（或其中某个标题下的内容）渲染在首页上，Dataview 等也能用。": {
    "ja": "任意のノートや見出し以下の内容をホームに表示します。Dataviewなどにも対応。",
    "en": "Render a note or heading section on the home page, including Dataview."
  },
  "点击右上角齿轮选择要嵌入的笔记": {
    "ja": "右上の歯車から埋め込むノートを選択",
    "en": "Use the gear to select a note to embed"
  },
  "读取失败": {
    "ja": "読み込みに失敗しました",
    "en": "Read failed"
  },
  "打开笔记 ↗": {
    "ja": "ノートを開く ↗",
    "en": "Open note ↗"
  },
  "笔记路径": {
    "ja": "ノートのパス",
    "en": "Note path"
  },
  "只显示某个标题下的内容": {
    "ja": "特定の見出し以下のみ表示",
    "en": "Show only a heading section"
  },
  "填写标题文字（不含 #），留空渲染整篇。": {
    "ja": "見出しの文字列（#を除く）を入力します。空欄で全文表示。",
    "en": "Enter the heading without #; blank renders the entire note."
  },
  "隐藏 frontmatter": {
    "ja": "frontmatterを非表示",
    "en": "Hide frontmatter"
  },
  "那年今日": {
    "ja": "過去の今日",
    "en": "On this day"
  },
  "往年同月同日创建的笔记，回顾当年的自己。": {
    "ja": "過去の同じ月日に作成したノートを振り返ります。",
    "en": "Revisit notes created on this day in previous years."
  },
  "往年的今天还没有笔记": {
    "ja": "過去の今日のノートがありません",
    "en": "No notes from this day in previous years"
  },
  "留空为全库。": {
    "ja": "空欄で保管庫全体。",
    "en": "Blank means entire vault."
  },
  "创建日期字段": {
    "ja": "作成日のプロパティ",
    "en": "Creation date fields"
  },
  "frontmatter 中依次尝试的字段名，一行一个。": {
    "ja": "frontmatterで順に確認するプロパティ名。1行につき1つ。",
    "en": "Frontmatter fields to try in order, one per line."
  },
  "识别文件名中的日期": {
    "ja": "ファイル名の日付を認識",
    "en": "Recognize dates in filenames"
  },
  "如 2024-09-14.md 视为该日创建。": {
    "ja": "例：2024-09-14.mdをその日に作成したものとして扱います。",
    "en": "Treat 2024-09-14.md as created on that day."
  },
  "回退到文件创建时间": {
    "ja": "ファイルの作成日時を使用",
    "en": "Fall back to file creation time"
  },
  "没有日期字段时使用文件系统 ctime（同步后可能不准）。": {
    "ja": "日付プロパティがない場合はファイルのctimeを使用します（同期後は不正確な場合があります）。",
    "en": "Use filesystem ctime if no date field exists (may be inaccurate after sync)."
  },
  "自定义语录": {
    "ja": "カスタム名言",
    "en": "Custom quotes"
  },
  "内置语录": {
    "ja": "内蔵名言",
    "en": "Built-in quotes"
  },
  "每日一言": {
    "ja": "今日のひとこと",
    "en": "Daily quote"
  },
  "从指定笔记（一行一条）或自定义列表中每天挑一句。": {
    "ja": "指定ノート（1行1件）やカスタム一覧から毎日1つ選びます。",
    "en": "Choose a daily quote from a note or custom list."
  },
  "换一条": {
    "ja": "別のひとこと",
    "en": "Another quote"
  },
  "语录来源笔记": {
    "ja": "名言の参照ノート",
    "en": "Quote source note"
  },
  "一行一条语录（列表符号会自动去掉）。留空则使用下方自定义语录或内置语录。": {
    "ja": "1行につき1件（リスト記号は自動除去）。空欄でカスタムまたは内蔵名言を使用します。",
    "en": "One quote per line (list markers removed). Blank uses custom or built-in quotes."
  },
  "选取方式": {
    "ja": "選択方法",
    "en": "Selection mode"
  },
  "每天固定一条": {
    "ja": "毎日1つ固定",
    "en": "One per day"
  },
  "每次打开随机": {
    "ja": "開くたびにランダム",
    "en": "Random on each open"
  },
  "一行一条；来源笔记为空时使用。": {
    "ja": "1行につき1件。参照ノートが空欄の場合に使用します。",
    "en": "One per line; used when source note is blank."
  },
  "笔记": {
    "ja": "ノート",
    "en": "Notes"
  },
  "标签": {
    "ja": "タグ",
    "en": "Tags"
  },
  "约字数": {
    "ja": "概算文字数",
    "en": "Approximate word count"
  },
  "附件": {
    "ja": "添付ファイル",
    "en": "Attachments"
  },
  "文件夹": {
    "ja": "フォルダ",
    "en": "Folders"
  },
  "库龄（天）": {
    "ja": "保管庫の経過日数",
    "en": "Vault age (days)"
  },
  "今日新建": {
    "ja": "今日の新規ノート",
    "en": "Created today"
  },
  "本周修改": {
    "ja": "今週更新",
    "en": "Modified this week"
  },
  "库统计": {
    "ja": "保管庫統計",
    "en": "Vault statistics"
  },
  "笔记 / 标签 / 字数 / 附件等知识库概览数字。": {
    "ja": "ノート・タグ・文字数・添付ファイルなどの統計。",
    "en": "Overview of notes, tags, word count and attachments."
  },
  "知识库概览": {
    "ja": "保管庫の概要",
    "en": "Vault overview"
  },
  "显示的数字（按勾选顺序排列）": {
    "ja": "表示する統計（選択順）",
    "en": "Statistics to display (selection order)"
  },
  "库龄起算日": {
    "ja": "保管庫の起算日",
    "en": "Vault start date"
  },
  "留空自动取库内最早文件。": {
    "ja": "空欄の場合は最も古いファイルを使用します。",
    "en": "Blank uses the oldest file in the vault."
  },
  "一行一个，统计时跳过这些文件夹（例如模板、附件目录）。": {
    "ja": "1行につき1つ。テンプレートや添付フォルダなどを統計から除外します。",
    "en": "One per line; exclude these folders from statistics."
  },
  "欢迎横幅": {
    "ja": "ウェルカムバナー",
    "en": "Welcome banner"
  },
  "问候语、实时时钟、天气、库龄与目标倒计时。": {
    "ja": "挨拶、時計、天気、保管庫の経過日数、カウントダウン。",
    "en": "Greeting, clock, weather, vault age and countdown."
  },
  "称呼": {
    "ja": "呼び名",
    "en": "Name"
  },
  "问候语里显示的名字，留空只显示时段问候。": {
    "ja": "挨拶に表示する名前。空欄なら時間帯の挨拶のみ。",
    "en": "Name shown in greeting; blank shows only the greeting."
  },
  "横幅背景图": {
    "ja": "バナー背景画像",
    "en": "Banner background"
  },
  "库内图片路径，留空使用渐变背景。": {
    "ja": "保管庫内の画像パス。空欄でグラデーション背景。",
    "en": "Vault image path; blank uses a gradient."
  },
  "显示内容": {
    "ja": "表示内容",
    "en": "Display content"
  },
  "问候语": {
    "ja": "挨拶",
    "en": "Greeting"
  },
  "笔记 / 标签数量": {
    "ja": "ノート・タグの件数",
    "en": "Note and tag counts"
  },
  "实时时钟": {
    "ja": "リアルタイム時計",
    "en": "Live clock"
  },
  "时钟显示秒": {
    "ja": "秒を表示",
    "en": "Show seconds"
  },
  "库龄徽章": {
    "ja": "保管庫の経過日数バッジ",
    "en": "Vault age badge"
  },
  "倒计时徽章": {
    "ja": "カウントダウンバッジ",
    "en": "Countdown badge"
  },
  "天气": {
    "ja": "天気",
    "en": "Weather"
  },
  "显示天气": {
    "ja": "天気を表示",
    "en": "Show weather"
  },
  "需要联网；数据 30 分钟缓存一次。": {
    "ja": "ネット接続が必要です。データは30分間キャッシュされます。",
    "en": "Requires internet; data is cached for 30 minutes."
  },
  "数据源": {
    "ja": "データソース",
    "en": "Data source"
  },
  "中国气象局：国家站覆盖到县区，免密钥。Open-Meteo：全球，免密钥，中文县名需手动选站或填坐标。和风天气：需自己的 API Host 与 Key。": {
    "ja": "中国気象局：中国の観測所、キー不要。Open-Meteo：世界対応、キー不要。和風天気：APIホストとキーが必要。",
    "en": "CMA: Chinese stations, no key. Open-Meteo: worldwide, no key. QWeather: requires API host and key."
  },
  "中国气象局（默认）": {
    "ja": "中国気象局（既定）",
    "en": "China Meteorological Administration (default)"
  },
  "和风天气": {
    "ja": "QWeather",
    "en": "QWeather"
  },
  "和风 API Host": {
    "ja": "QWeather APIホスト",
    "en": "QWeather API host"
  },
  "控制台 → 设置里的专属地址，形如 abc123.xy.qweatherapi.com。": {
    "ja": "管理画面の設定にある専用アドレス（例：abc123.xy.qweatherapi.com）。",
    "en": "Dedicated address in console settings, e.g. abc123.xy.qweatherapi.com."
  },
  "和风 API Key": {
    "ja": "QWeather APIキー",
    "en": "QWeather API key"
  },
  "库龄与倒计时": {
    "ja": "保管庫の経過日数とカウントダウン",
    "en": "Vault age and countdown"
  },
  "留空时自动取库内最早文件的创建日期。": {
    "ja": "空欄の場合は最も古いファイルの作成日を使用します。",
    "en": "Blank uses the oldest file creation date."
  },
  "目标名称": {
    "ja": "目標名",
    "en": "Target name"
  },
  "城市 / 区县": {
    "ja": "都市・地域",
    "en": "City / district"
  },
  "查找": {
    "ja": "検索",
    "en": "Search"
  },
  "未选定站点：会按名字自动匹配第一个结果，点“查找”可以手动挑选。": {
    "ja": "地点が未選択です。名前の最初の検索結果を使用します。「検索」で手動選択できます。",
    "en": "No station selected; the first name match is used. Search to select manually."
  },
  "先输入城市 / 区县名。": {
    "ja": "都市名・地域名を入力してください。",
    "en": "Enter a city or district first."
  },
  "查找中…": {
    "ja": "検索中…",
    "en": "Searching…"
  },
  "没找到。试试不带“县 / 区”，或换上一级城市名。": {
    "ja": "見つかりませんでした。別の都市名や地域名を試してください。",
    "en": "No results. Try a shorter or nearby city name."
  },
  "点一个选定：": {
    "ja": "地点を選択：",
    "en": "Select a location:"
  },
  "目标": {
    "ja": "目標",
    "en": "Target"
  },
  "近 7 天": {
    "ja": "直近7日",
    "en": "Last 7 days"
  },
  "近 30 天": {
    "ja": "直近30日",
    "en": "Last 30 days"
  },
  "近一年": {
    "ja": "直近1年",
    "en": "Last year"
  },
  "习惯打卡": {
    "ja": "習慣トラッカー",
    "en": "Habit tracker"
  },
  "今日打卡 + GitHub 风格热力图；可存在插件里或写入每日日记。": {
    "ja": "今日の習慣チェックとGitHub風ヒートマップ。プラグイン内またはデイリーノートに保存できます。",
    "en": "Daily habit check-ins and GitHub-style heatmap; store locally or in daily notes."
  },
  "本地记录": {
    "ja": "ローカル記録",
    "en": "Local records"
  },
  "连续有打卡的天数（今天还没打卡不算中断）": {
    "ja": "連続記録日数（今日が未記録でも途切れません）",
    "en": "Consecutive check-in days (today does not break the streak yet)"
  },
  "日记": {
    "ja": "日記",
    "en": "Daily note"
  },
  "打开今天的日记": {
    "ja": "今日のデイリーノートを開く",
    "en": "Open today's daily note"
  },
  "周": {
    "ja": "週",
    "en": "Week"
  },
  "月": {
    "ja": "月",
    "en": "Month"
  },
  "年": {
    "ja": "年",
    "en": "Year"
  },
  "今日": {
    "ja": "今日",
    "en": "Today"
  },
  "习惯列表": {
    "ja": "習慣一覧",
    "en": "Habits"
  },
  "一行一个，最多 12 个。": {
    "ja": "1行につき1つ、最大12件。",
    "en": "One per line, up to 12."
  },
  "默认时间范围": {
    "ja": "既定の期間",
    "en": "Default time range"
  },
  "数据存储位置": {
    "ja": "データ保存先",
    "en": "Data storage"
  },
  "本地记录：保存在插件数据中，零配置。Daily Note：读写当天日记里的打卡任务块（跟随核心“每日笔记”插件的文件夹与日期格式）。": {
    "ja": "ローカル記録：プラグインデータに保存。Daily Note：デイリーノートのタスク欄に読み書きします。",
    "en": "Local records: stored in plugin data. Daily Note: read/write tasks in the daily note using core Daily Notes settings."
  },
  "本地记录（插件数据）": {
    "ja": "ローカル記録（プラグインデータ）",
    "en": "Local records (plugin data)"
  },
  "Daily Note（每日日记）": {
    "ja": "Daily Note（デイリーノート）",
    "en": "Daily Note"
  },
  "日记中的打卡标题": {
    "ja": "日記内の習慣記録の見出し",
    "en": "Habit heading in daily note"
  },
  "Daily Note 模式下托管的标题行，标题下的 - [ ] 任务即为习惯。": {
    "ja": "Daily Noteモードで管理する見出し。見出し下の - [ ] タスクが習慣になります。",
    "en": "Managed heading in Daily Note mode; tasks under it are habits."
  },
  "清空本地打卡记录": {
    "ja": "ローカルの習慣記録を消去",
    "en": "Clear local habit records"
  },
  "清空": {
    "ja": "消去",
    "en": "Clear"
  },
  "本地打卡记录已清空（保存后生效）": {
    "ja": "ローカルの習慣記録を消去しました（保存後に反映）",
    "en": "Local habit records cleared (effective after saving)"
  },
  "写入日记失败，请检查每日笔记设置": {
    "ja": "日記への書き込みに失敗しました。デイリーノート設定を確認してください。",
    "en": "Could not write daily note. Check Daily Notes settings."
  },
  "打开日记失败": {
    "ja": "日記を開けませんでした",
    "en": "Could not open daily note"
  },
  "专注": {
    "ja": "集中",
    "en": "Focus"
  },
  "短休息": {
    "ja": "短い休憩",
    "en": "Short break"
  },
  "长休息": {
    "ja": "長い休憩",
    "en": "Long break"
  },
  "番茄时钟": {
    "ja": "ポモドーロタイマー",
    "en": "Pomodoro timer"
  },
  "专注 / 短休息 / 长休息循环计时，到点提示音 + 通知，记录每天完成的番茄数。": {
    "ja": "集中・短い休憩・長い休憩を繰り返し、通知と完了回数の記録を行います。",
    "en": "Cycle focus and short/long breaks with alerts and daily completed session counts."
  },
  "这个番茄要做什么？": {
    "ja": "この集中時間で取り組むことは？",
    "en": "What will you work on?"
  },
  "当前任务": {
    "ja": "現在のタスク",
    "en": "Current task"
  },
  "重置本段": {
    "ja": "現在のタイマーをリセット",
    "en": "Reset current session"
  },
  "暂停": {
    "ja": "一時停止",
    "en": "Pause"
  },
  "继续": {
    "ja": "再開",
    "en": "Resume"
  },
  "开始": {
    "ja": "開始",
    "en": "Start"
  },
  "跳过本段（不计数）": {
    "ja": "現在のセッションをスキップ（記録なし）",
    "en": "Skip session (not counted)"
  },
  "跳过休息": {
    "ja": "休憩をスキップ",
    "en": "Skip break"
  },
  "专注时长（分钟）": {
    "ja": "集中時間（分）",
    "en": "Focus duration (minutes)"
  },
  "短休息（分钟）": {
    "ja": "短い休憩（分）",
    "en": "Short break (minutes)"
  },
  "长休息（分钟）": {
    "ja": "長い休憩（分）",
    "en": "Long break (minutes)"
  },
  "几个番茄后长休息": {
    "ja": "長い休憩までの集中回数",
    "en": "Sessions before long break"
  },
  "完成这么多个专注段后进入长休息。": {
    "ja": "指定回数の集中セッション完了後に長い休憩へ移行します。",
    "en": "Take a long break after this many focus sessions."
  },
  "休息自动开始": {
    "ja": "休憩を自動開始",
    "en": "Auto-start breaks"
  },
  "专注到点后立刻开始计时休息。": {
    "ja": "集中時間の終了後、すぐに休憩を開始します。",
    "en": "Start the break immediately after focus ends."
  },
  "专注自动开始": {
    "ja": "集中を自動開始",
    "en": "Auto-start focus"
  },
  "休息结束后自动开始下一个番茄。": {
    "ja": "休憩終了後に次の集中を開始します。",
    "en": "Start the next focus session when a break ends."
  },
  "提示音": {
    "ja": "通知音",
    "en": "Chime"
  },
  "到点时播放一段短提示音。": {
    "ja": "終了時に短い通知音を鳴らします。",
    "en": "Play a short chime when the timer ends."
  },
  "试听": {
    "ja": "試聴",
    "en": "Preview sound"
  },
  "系统通知": {
    "ja": "システム通知",
    "en": "System notifications"
  },
  "到点时弹出系统通知；Obsidian 内的提示总会显示。": {
    "ja": "終了時にシステム通知を表示します。Obsidian内の通知は常に表示されます。",
    "en": "Show system notifications at completion; in-app notices always appear."
  },
  "清空番茄记录": {
    "ja": "ポモドーロ記録を消去",
    "en": "Clear Pomodoro history"
  },
  "番茄记录已清空（保存后生效）": {
    "ja": "ポモドーロ記録を消去しました（保存後に反映）",
    "en": "Pomodoro history cleared (effective after saving)"
  },
  "任务看板": {
    "ja": "タスクボード",
    "en": "Task board"
  },
  "把笔记里的 - [ ] 待办按 [ ] / [/] / [x] 分成三列，拖拽改状态、回车新增。": {
    "ja": "ノート内のタスクを未着手・進行中・完了に分類し、ドラッグで状態を変更できます。",
    "en": "Organize Markdown tasks into three columns; drag to change status, Enter to add."
  },
  "待办": {
    "ja": "未着手",
    "en": "To do"
  },
  "进行中": {
    "ja": "進行中",
    "en": "In progress"
  },
  "已完成": {
    "ja": "完了",
    "en": "Done"
  },
  "添加或拖入待办": {
    "ja": "タスクを追加またはドラッグ",
    "en": "Add or drag a task here"
  },
  "＋ 添加待办": {
    "ja": "＋ タスクを追加",
    "en": "+ Add task"
  },
  "待办来源": {
    "ja": "タスクの参照元",
    "en": "Task source"
  },
  "一个笔记文件，或一个文件夹（扫描其中所有笔记的 - [ ] 任务）。留空为全库。": {
    "ja": "ノートまたはフォルダ内のタスクを検索します。空欄で保管庫全体。",
    "en": "A note or folder to scan for tasks; blank means entire vault."
  },
  "新增待办写入的文件": {
    "ja": "新規タスクの保存先",
    "en": "New task destination"
  },
  "来源是文件夹或全库时，新待办会追加到该文件（自动创建）。": {
    "ja": "参照元がフォルダまたは保管庫全体の場合、新規タスクをこのファイルへ追加します（自動作成）。",
    "en": "When scanning a folder or vault, append new tasks to this file (created if absent)."
  },
  "最多显示条数": {
    "ja": "最大表示件数",
    "en": "Maximum items"
  },
  "隐藏“已完成”列": {
    "ja": "完了列を非表示",
    "en": "Hide Done column"
  },
  "列标题": {
    "ja": "列のタイトル",
    "en": "Column titles"
  },
  "待办列": {
    "ja": "未着手列",
    "en": "To do column"
  },
  "进行中列": {
    "ja": "進行中列",
    "en": "In progress column"
  },
  "已完成列": {
    "ja": "完了列",
    "en": "Done column"
  },
  "全库": {
    "ja": "保管庫全体",
    "en": "Entire vault"
  },
  "任务行已不存在": {
    "ja": "タスク行が存在しません",
    "en": "Task line no longer exists"
  },
  "文件已被修改，请刷新后重试": {
    "ja": "ファイルが変更されました。更新して再試行してください。",
    "en": "File changed; refresh and try again."
  },
  "该行已不是任务": {
    "ja": "この行はタスクではありません",
    "en": "This line is no longer a task"
  },
  "任务所在文件不存在": {
    "ja": "タスクのファイルが存在しません",
    "en": "Task file does not exist"
  },
  "更新任务失败": {
    "ja": "タスクの更新に失敗しました",
    "en": "Task update failed"
  },
  "已删除任务行": {
    "ja": "タスク行を削除しました",
    "en": "Task line deleted"
  },
  "删除任务失败": {
    "ja": "タスクの削除に失敗しました",
    "en": "Task deletion failed"
  },
  "添加待办失败": {
    "ja": "タスクの追加に失敗しました",
    "en": "Task creation failed"
  },
  "切换完成": {
    "ja": "完了状態を切り替え",
    "en": "Toggle completion"
  },
  "双击编辑": {
    "ja": "ダブルクリックして編集",
    "en": "Double-click to edit"
  },
  "打开笔记": {
    "ja": "ノートを開く",
    "en": "Open note"
  },
  "编辑文字": {
    "ja": "テキストを編集",
    "en": "Edit text"
  },
  "删除任务行": {
    "ja": "タスク行を削除",
    "en": "Delete task line"
  },
  "新待办，回车添加": {
    "ja": "新規タスク（Enterで追加）",
    "en": "New task, Enter to add"
  },
  "刚刚": {
    "ja": "たった今",
    "en": "Just now"
  },
  "夜深了": {
    "ja": "こんばんは",
    "en": "Good night"
  },
  "早上好": {
    "ja": "おはようございます",
    "en": "Good morning"
  },
  "上午好": {
    "ja": "おはようございます",
    "en": "Good morning"
  },
  "中午好": {
    "ja": "こんにちは",
    "en": "Good day"
  },
  "下午好": {
    "ja": "こんにちは",
    "en": "Good afternoon"
  },
  "晚上好": {
    "ja": "こんばんは",
    "en": "Good evening"
  },
  "周日": {
    "ja": "日",
    "en": "Sun"
  },
  "周一": {
    "ja": "月",
    "en": "Mon"
  },
  "周二": {
    "ja": "火",
    "en": "Tue"
  },
  "周三": {
    "ja": "水",
    "en": "Wed"
  },
  "周四": {
    "ja": "木",
    "en": "Thu"
  },
  "周五": {
    "ja": "金",
    "en": "Fri"
  },
  "周六": {
    "ja": "土",
    "en": "Sat"
  },
  "坐标": {
    "ja": "座標",
    "en": "Coordinates"
  },
  "晴": {
    "ja": "晴れ",
    "en": "Clear"
  },
  "晴间多云": {
    "ja": "晴れ時々曇り",
    "en": "Mostly clear"
  },
  "多云": {
    "ja": "曇り時々晴れ",
    "en": "Partly cloudy"
  },
  "阴": {
    "ja": "曇り",
    "en": "Overcast"
  },
  "雾": {
    "ja": "霧",
    "en": "Fog"
  },
  "毛毛雨": {
    "ja": "霧雨",
    "en": "Drizzle"
  },
  "雨": {
    "ja": "雨",
    "en": "Rain"
  },
  "雪": {
    "ja": "雪",
    "en": "Snow"
  },
  "阵雨": {
    "ja": "にわか雨",
    "en": "Rain showers"
  },
  "阵雪": {
    "ja": "にわか雪",
    "en": "Snow showers"
  },
  "雷雨": {
    "ja": "雷雨",
    "en": "Thunderstorm"
  },
  "未知": {
    "ja": "不明",
    "en": "Unknown"
  },
  "和风天气需要填写 API Host 和 Key": {
    "ja": "QWeatherのAPIホストとキーを入力してください。",
    "en": "QWeather requires an API host and key."
  },
  "粘贴代码注册自定义组件": {
    "ja": "コードを貼り付けてカスタムウィジェットを登録",
    "en": "Paste code to register a custom widget"
  },
  "将符合规范的组件 JavaScript 代码粘贴至下方输入框。点击确定后将自动校验语法、保存为脚本文件并即时生效。": {
    "ja": "仕様に沿ったJavaScriptコードを貼り付けてください。確認後に構文を検証し、スクリプトとして保存して反映します。",
    "en": "Paste valid widget JavaScript. Confirmation checks syntax, saves the script and applies it immediately."
  },
  "校验并注册": {
    "ja": "検証して登録",
    "en": "Validate and register"
  },
  "未找到指定的自定义组件": {
    "ja": "指定のカスタムウィジェットが見つかりません",
    "en": "Custom widget not found"
  },
  "此操作会将对应的 .js 脚本文件移至回收站，并注销该组件。": {
    "ja": "対応する.jsファイルをごみ箱に移動し、登録を解除します。",
    "en": "Move the corresponding .js script to trash and unregister the widget."
  },
  "同时从所有首页布局中移除该组件卡片": {
    "ja": "すべてのホームからウィジェットカードも削除",
    "en": "Also remove widget cards from all home pages"
  },
  "移至回收站并删除": {
    "ja": "ごみ箱に移動して削除",
    "en": "Move to trash and delete"
  },
  "选择要删除的自定义组件...": {
    "ja": "削除するカスタムウィジェットを選択...",
    "en": "Select a custom widget to delete..."
  },
  "此组件由插件「{provider}」提供，启用该插件后会自动显示。": {
    "ja": "このウィジェットは「{provider}」によって提供されます。有効化すると自動表示します。",
    "en": "This widget is provided by “{provider}”. Enable it to display the widget."
  },
  "组件类型「{kind}」由第三方插件提供，插件尚未加载；配置已保留。": {
    "ja": "ウィジェット「{kind}」の提供元プラグインは未読み込みです。設定は保持されています。",
    "en": "Widget “{kind}” is provided by a third-party plugin that is not loaded; settings are preserved."
  },
  "确定删除“{title}”？": {
    "ja": "「{title}」を削除しますか？",
    "en": "Delete “{title}”?"
  },
  "高 {h} 行": {
    "ja": "高さ {h} 行",
    "en": "Height {h} rows"
  },
  "{w} 列 × {h} 行": {
    "ja": "{w} 列 × {h} 行",
    "en": "{w} columns × {h} rows"
  },
  "配置组件 · {name}": {
    "ja": "ウィジェット設定・{name}",
    "en": "Configure widget · {name}"
  },
  "网格共 {count} 列。": {
    "ja": "グリッドは全{count}列です。",
    "en": "The grid has {count} columns."
  },
  "{folder} · {count} 篇": {
    "ja": "{folder}・{count} 件",
    "en": "{folder} · {count} notes"
  },
  "全库 · {count} 篇": {
    "ja": "保管庫全体・{count} 件",
    "en": "Entire vault · {count} notes"
  },
  "{count} 个入口": {
    "ja": "{count} 件のショートカット",
    "en": "{count} shortcuts"
  },
  "不存在：{path}": {
    "ja": "存在しません：{path}",
    "en": "Not found: {path}"
  },
  "笔记不存在：{path}": {
    "ja": "ノートが存在しません：{path}",
    "en": "Note not found: {path}"
  },
  "{count} 年前": {
    "ja": "{count} 年前",
    "en": "{count} years ago"
  },
  "{count} 分钟前": {
    "ja": "{count} 分前",
    "en": "{count} min ago"
  },
  "{count} 小时前": {
    "ja": "{count} 時間前",
    "en": "{count} hr ago"
  },
  "{count} 天前": {
    "ja": "{count} 日前",
    "en": "{count} days ago"
  },
  "连续 {count} 天": {
    "ja": "連続 {count} 日",
    "en": "{count} day streak"
  },
  "当前共 {count} 条本地记录（不影响日记文件）。": {
    "ja": "ローカル記録は {count} 件です（日記ファイルには影響しません）。",
    "en": "{count} local records (daily note files are unaffected)."
  },
  "查找失败：{error}": {
    "ja": "検索に失敗しました：{error}",
    "en": "Search failed: {error}"
  },
  "已选定：{location}": {
    "ja": "選択済み：{location}",
    "en": "Selected: {location}"
  },
  "打开 {name}": {
    "ja": "{name} を開く",
    "en": "Open {name}"
  },
  "{path}（尚未创建）": {
    "ja": "{path}（未作成）",
    "en": "{path} (not created yet)"
  },
  "{label} · {count} 条": {
    "ja": "{label}・{count} 件",
    "en": "{label} · {count} items"
  },
  "移到「{label}」": {
    "ja": "「{label}」へ移動",
    "en": "Move to “{label}”"
  },
  "逾期 · {date}": {
    "ja": "期限超過・{date}",
    "en": "Overdue · {date}"
  },
  "今天 · {date}": {
    "ja": "今日・{date}",
    "en": "Today · {date}"
  },
  "{count} 篇笔记": {
    "ja": "ノート {count} 件",
    "en": "{count} notes"
  },
  "{count} 标签": {
    "ja": "タグ {count} 件",
    "en": "{count} tags"
  },
  "{count} 分钟": {
    "ja": "{count} 分",
    "en": "{count} min"
  },
  "本轮已完成 {done}/{total} 个番茄": {
    "ja": "今回の完了数 {done}/{total}",
    "en": "Completed {done}/{total} sessions in this round"
  },
  "今日 {today} · 本周 {week}": {
    "ja": "今日 {today}・今週 {week}",
    "en": "Today {today} · This week {week}"
  },
  "已记录 {total} 个番茄（保留最近 {days} 天）。": {
    "ja": "{total} 回記録済み（直近 {days} 日を保持）。",
    "en": "{total} sessions recorded (last {days} days retained)."
  },
  "Home Pages: 已成功加载 {count} 个自定义组件": {
    "ja": "Home Pages: {count} 個のカスタムウィジェットを読み込みました",
    "en": "Home Pages: Loaded {count} custom widgets"
  },
  "已加入首页：{name}": {
    "ja": "ホームに追加しました：{name}",
    "en": "Added to home: {name}"
  },
  "已重新加载自定义组件：{name}": {
    "ja": "再読み込みしました：{name}",
    "en": "Reloaded custom widget: {name}"
  },
  "已移除自定义组件：{kind}": {
    "ja": "カスタムウィジェットを解除しました：{kind}",
    "en": "Unregistered custom widget: {kind}"
  },
  "已删除自定义组件：{name}": {
    "ja": "カスタムウィジェットを削除しました：{name}",
    "en": "Deleted custom widget: {name}"
  },
  "创建目录失败：{path}": {
    "ja": "フォルダ作成に失敗しました：{path}",
    "en": "Folder creation failed: {path}"
  },
  "已创建示例组件：{path}": {
    "ja": "サンプルを作成しました：{path}",
    "en": "Created demo widget: {path}"
  },
  "创建示例文件失败：{path}": {
    "ja": "サンプルファイルの作成に失敗しました：{path}",
    "en": "Demo file creation failed: {path}"
  },
  "校验失败：{error}": {
    "ja": "検証に失敗しました：{error}",
    "en": "Validation failed: {error}"
  },
  "删除自定义组件：{name}": {
    "ja": "カスタムウィジェットを削除：{name}",
    "en": "Delete custom widget: {name}"
  },
  "确定要删除自定义组件「{name}」({kind}) 吗？": {
    "ja": "カスタムウィジェット「{name}」({kind}) を削除しますか？",
    "en": "Delete custom widget “{name}” ({kind})?"
  },
  "脚本文件：{path}": {
    "ja": "スクリプト：{path}",
    "en": "Script file: {path}"
  }
} as const;

type MessageKey = keyof typeof messages;
type Params = Record<string, string | number>;

export function translate(key: MessageKey, params: Params = {}): string {
  const language = typeof getLanguage === "function" ? getLanguage().toLowerCase() : "zh";
  const message = language.startsWith("zh") ? key : language.startsWith("ja") ? messages[key].ja : messages[key].en;
  return message.replace(/\{(\w+)\}/g, (match, name: string) => Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match);
}
