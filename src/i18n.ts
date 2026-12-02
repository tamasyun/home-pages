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
  },
  "手写": {
    "ja": "手書き",
    "en": "Handwriting"
  },
  "文本": {
    "ja": "テキスト",
    "en": "Text"
  },
  "原文": {
    "ja": "原文",
    "en": "Source text"
  },
  "手写笔记": {
    "ja": "手書きノート",
    "en": "Handwritten note"
  },
  "收藏": {
    "ja": "お気に入り",
    "en": "Favorite"
  },
  "批注": {
    "ja": "注釈",
    "en": "Annotation"
  },
  "待补充题干": {
    "ja": "問題文が未入力です",
    "en": "Question stem missing"
  },
  "未找到 Mobile Ink Annotation Pro 的命令，请确认插件已启用": {
    "ja": "Mobile Ink Annotation Proのコマンドが見つかりません。有効化されているか確認してください。",
    "en": "Mobile Ink Annotation Pro command not found. Check that the plugin is enabled."
  },
  "已打开题库，请点击“新建题目”开始录入": {
    "ja": "問題集を開きました。「新規問題」を押して入力してください。",
    "en": "Question bank opened. Select New question to enter a question."
  },
  "单选": {
    "ja": "単一選択",
    "en": "Single choice"
  },
  "多选": {
    "ja": "複数選択",
    "en": "Multiple choice"
  },
  "判断": {
    "ja": "正誤判定",
    "en": "True/false"
  },
  "填空": {
    "ja": "穴埋め",
    "en": "Fill in the blank"
  },
  "简答": {
    "ja": "短答",
    "en": "Short answer"
  },
  "计算": {
    "ja": "計算",
    "en": "Calculation"
  },
  "案例": {
    "ja": "事例",
    "en": "Case study"
  },
  "题目": {
    "ja": "問題",
    "en": "Question"
  },
  "收件箱待处理": {
    "ja": "受信箱の未処理",
    "en": "Inbox pending"
  },
  "今日新增批注": {
    "ja": "今日の新規注釈",
    "en": "New annotations today"
  },
  "收藏卡片": {
    "ja": "お気に入りカード",
    "en": "Favorite cards"
  },
  "已归档": {
    "ja": "アーカイブ済み",
    "en": "Archived"
  },
  "全部": {
    "ja": "すべて",
    "en": "All"
  },
  "收件箱": {
    "ja": "受信箱",
    "en": "Inbox"
  },
  "收件箱已清空，今天没有待处理的批注": {
    "ja": "受信箱は空です。今日の未処理注釈はありません。",
    "en": "Inbox is clear; no pending annotations today."
  },
  "没有符合条件的批注": {
    "ja": "条件に一致する注釈がありません",
    "en": "No matching annotations"
  },
  "卡片": {
    "ja": "カード",
    "en": "Card"
  },
  "今日待复习": {
    "ja": "今日の復習",
    "en": "Due for review today"
  },
  "开始今日复习": {
    "ja": "今日の復習を開始",
    "en": "Start today's review"
  },
  "新题": {
    "ja": "新規問題",
    "en": "New questions"
  },
  "难题": {
    "ja": "難問",
    "en": "Difficult questions"
  },
  "打开题库": {
    "ja": "問題集を開く",
    "en": "Open question bank"
  },
  "新增题目": {
    "ja": "問題を追加",
    "en": "Add question"
  },
  "今日无到期": {
    "ja": "今日の復習期限なし",
    "en": "None due today"
  },
  "题库还没有题目。": {
    "ja": "問題集に問題がありません。",
    "en": "The question bank is empty."
  },
  "创建第一道题": {
    "ja": "最初の問題を作成",
    "en": "Create first question"
  },
  "打开题目": {
    "ja": "問題を開く",
    "en": "Open question"
  },
  "每日一题": {
    "ja": "今日の一問",
    "en": "Daily question"
  },
  "查看题目 →": {
    "ja": "問題を見る →",
    "en": "View question →"
  },
  "批注与复习": {
    "ja": "注釈と復習",
    "en": "Annotations and review"
  },
  "Mobile Ink Annotation：今日待复习题数、收件箱待处理、今日新增，以及最近批注（缩略图 / OCR 文字 / 标签 / 卡片）。": {
    "ja": "Mobile Ink Annotationの復習予定、未処理項目、今日の新規項目、最近の注釈（サムネイル・OCR・タグ・カード）。",
    "en": "Mobile Ink Annotation: due reviews, pending inbox, new items today and recent annotations (thumbnails, OCR, tags and cards)."
  },
  "未找到数据": {
    "ja": "データが見つかりません",
    "en": "No data found"
  },
  "未读取到批注中心数据：请确认已安装 Mobile Ink Annotation Pro 并打开过批注中心，或在设置里指定数据目录。": {
    "ja": "注釈データを読み込めません。Mobile Ink Annotation Proをインストールして注釈センターを開くか、データフォルダを設定してください。",
    "en": "No annotation center data. Install Mobile Ink Annotation Pro and open its center, or specify the data directory."
  },
  "打开批注中心": {
    "ja": "注釈センターを開く",
    "en": "Open annotation center"
  },
  "卡片收藏夹": {
    "ja": "お気に入りカード",
    "en": "Favorite cards"
  },
  "复习": {
    "ja": "復習",
    "en": "Review"
  },
  "默认面板": {
    "ja": "既定のパネル",
    "en": "Default panel"
  },
  "复习（题库）": {
    "ja": "復習（問題集）",
    "en": "Review (question bank)"
  },
  "显示统计磁贴": {
    "ja": "統計タイルを表示",
    "en": "Show statistics tiles"
  },
  "显示批注列表": {
    "ja": "注釈一覧を表示",
    "en": "Show annotation list"
  },
  "显示缩略图": {
    "ja": "サムネイルを表示",
    "en": "Show thumbnails"
  },
  "默认状态筛选": {
    "ja": "既定の状態フィルター",
    "en": "Default status filter"
  },
  "只看集合": {
    "ja": "コレクションを限定",
    "en": "Filter collection"
  },
  "填集合 id 或名称（如 错题 / 收藏），留空显示全部。": {
    "ja": "コレクションIDまたは名前を入力。空欄で全件表示。",
    "en": "Enter collection ID or name; blank shows all."
  },
  "最近更新": {
    "ja": "最近の更新",
    "en": "Recently updated"
  },
  "最多条数": {
    "ja": "最大表示件数",
    "en": "Maximum items"
  },
  "数据来源": {
    "ja": "データソース",
    "en": "Data source"
  },
  "插件 id": {
    "ja": "プラグインID",
    "en": "Plugin ID"
  },
  "默认 mobile-ink-annotation-pro；目录留空时会从该插件的 data.json 读取自定义数据目录。": {
    "ja": "既定はmobile-ink-annotation-pro。フォルダが空欄の場合はプラグインのdata.jsonから取得します。",
    "en": "Default: mobile-ink-annotation-pro. If blank, read its data.json for the directory."
  },
  "批注中心目录": {
    "ja": "注釈センターのフォルダ",
    "en": "Annotation center directory"
  },
  "包含 index.json / question-bank.json 的目录，留空自动检测。": {
    "ja": "index.json / question-bank.jsonがあるフォルダ。空欄で自動検出。",
    "en": "Directory containing index.json and question-bank.json; blank auto-detects."
  },
  "原文批注目录": {
    "ja": "原文注釈フォルダ",
    "en": "Source annotation directory"
  },
  "卡片收藏目录": {
    "ja": "お気に入りカードのフォルダ",
    "en": "Favorite cards directory"
  },
  "库数据源表格的记录在运行时生成，请改用“嵌入”模式显示。": {
    "ja": "保管庫データソースのレコードは実行時に生成されます。「埋め込み」モードを使用してください。",
    "en": "Vault data-source records are generated at runtime. Use Embed mode."
  },
  "没有符合条件的记录": {
    "ja": "条件に一致するレコードがありません",
    "en": "No matching records"
  },
  "（无标题）": {
    "ja": "（無題）",
    "en": "(Untitled)"
  },
  "库里还没有 .duowei 表格；在多维表格里建一张带日期或状态字段的表，待办会自动出现在这里。": {
    "ja": "保管庫に.duoweiテーブルがありません。日付または状態フィールドのあるテーブルを作成すると、タスクが自動表示されます。",
    "en": "No .duowei tables. Create one with a date or status field to display tasks automatically."
  },
  "没有逾期、到期或进行中的记录，一切安好。": {
    "ja": "期限超過・期限間近・進行中のレコードはありません。",
    "en": "No overdue, due or in-progress records."
  },
  "待办与日程（多维表格）": {
    "ja": "タスクと予定（多次元テーブル）",
    "en": "Tasks and schedule (Duowei)"
  },
  "待办与日程": {
    "ja": "タスクと予定",
    "en": "Tasks and schedule"
  },
  "从库内所有 .duowei 表格提炼待办：已逾期、今天、即将到期、进行中、最近更新；也可切换为单表记录列表或嵌入视图。": {
    "ja": "保管庫の.duoweiテーブルから期限超過・今日・期限間近・進行中・最近更新のタスクを抽出します。単一テーブル一覧や埋め込みビューにも対応。",
    "en": "Extract overdue, today, upcoming, active and recently updated tasks from .duowei tables, or show a single table or embedded view."
  },
  "点击右上角齿轮选择一个 .duowei 表格": {
    "ja": "右上の歯車から.duoweiテーブルを選択",
    "en": "Use the gear to select a .duowei table"
  },
  "无法解析该 .duowei 文件": {
    "ja": ".duoweiファイルを解析できません",
    "en": "Could not parse .duowei file"
  },
  "未检测到多维表格插件，已回退为记录列表。": {
    "ja": "多次元テーブルプラグインが見つからないため、レコード一覧を表示します。",
    "en": "Duowei plugin not detected; showing record list."
  },
  "打开表格 ↗": {
    "ja": "テーブルを開く ↗",
    "en": "Open table ↗"
  },
  "显示方式": {
    "ja": "表示方法",
    "en": "Display mode"
  },
  "情报摘要：扫描库内全部表格，汇总今天 / 逾期 / 即将到期 / 进行中 / 最近更新的记录。记录列表：只看一张表，可按字段筛选。嵌入：由多维表格插件渲染指定视图或图表（需已启用该插件）。": {
    "ja": "概要：全テーブルのタスクを集約。レコード一覧：1つのテーブルをフィルター表示。埋め込み：指定のビューやグラフを表示（プラグインが必要）。",
    "en": "Digest: aggregate tasks across tables. Records: filter a single table. Embed: render a selected view or chart using the Duowei plugin."
  },
  "情报摘要（跨表格）": {
    "ja": "概要（複数テーブル）",
    "en": "Digest (across tables)"
  },
  "单表记录列表": {
    "ja": "単一テーブルのレコード一覧",
    "en": "Single-table records"
  },
  "嵌入表格视图 / 图表": {
    "ja": "テーブルビュー・グラフの埋め込み",
    "en": "Embed table view / chart"
  },
  "情报摘要设置": {
    "ja": "概要設定",
    "en": "Digest settings"
  },
  "只扫描该文件夹下的 .duowei 表格；留空为全库（自动跳过备份表与微信收件箱表）。": {
    "ja": "指定フォルダ内の.duoweiテーブルのみ検索。空欄で保管庫全体（バックアップとWeChat受信箱は除外）。",
    "en": "Scan .duowei tables in this folder; blank scans vault (skips backups and WeChat inbox)."
  },
  "排除的表格": {
    "ja": "除外テーブル",
    "en": "Excluded tables"
  },
  "一行一个 .duowei 路径或文件夹。": {
    "ja": "1行につき1つの.duoweiパスまたはフォルダ。",
    "en": "One .duowei path or folder per line."
  },
  "计划日期字段名": {
    "ja": "予定日フィールド名",
    "en": "Scheduled date fields"
  },
  "一行一个；留空时自动识别（截止 / 到期 / 开始 / 日期 …，跳过接收 / 创建 / 更新时间）。": {
    "ja": "1行につき1つ。空欄なら締切・開始・日付等を自動認識し、受信・作成・更新日時を除外します。",
    "en": "One per line; blank auto-detects due/start/date fields, excluding received/created/updated timestamps."
  },
  "今天": {
    "ja": "今日",
    "en": "Today"
  },
  "即将到期": {
    "ja": "期限間近",
    "en": "Upcoming"
  },
  "进行中（状态字段）": {
    "ja": "進行中（状態フィールド）",
    "en": "In progress (status field)"
  },
  "即将到期：未来几天": {
    "ja": "期限間近：今後の日数",
    "en": "Upcoming: days ahead"
  },
  "已逾期：回看几天": {
    "ja": "期限超過：遡る日数",
    "en": "Overdue: days back"
  },
  "最近更新：几天内": {
    "ja": "最近更新：対象日数",
    "en": "Recently updated: days"
  },
  "每个分区最多条数": {
    "ja": "セクションごとの最大件数",
    "en": "Maximum items per section"
  },
  "表格文件": {
    "ja": "テーブルファイル",
    "en": "Table file"
  },
  "（不使用）": {
    "ja": "（使用しない）",
    "en": "(Unused)"
  },
  "字段名": {
    "ja": "フィールド名",
    "en": "Field name"
  },
  "嵌入设置": {
    "ja": "埋め込み設定",
    "en": "Embed settings"
  },
  "视图": {
    "ja": "ビュー",
    "en": "View"
  },
  "留空使用第一个视图。": {
    "ja": "空欄の場合は最初のビューを使用。",
    "en": "Blank uses the first view."
  },
  "（默认视图）": {
    "ja": "（既定ビュー）",
    "en": "(Default view)"
  },
  "仪表盘图表": {
    "ja": "ダッシュボードのグラフ",
    "en": "Dashboard chart"
  },
  "填写仪表盘视图里的图表标题即可只显示该图表；留空显示表格。": {
    "ja": "グラフのタイトルを入力するとそのグラフのみ表示します。空欄ならテーブル。",
    "en": "Enter a chart title to show only that chart; blank shows the table."
  },
  "图表类型覆盖": {
    "ja": "グラフの種類を上書き",
    "en": "Chart type override"
  },
  "跟随图表设置": {
    "ja": "グラフ設定に従う",
    "en": "Use chart settings"
  },
  "数字": {
    "ja": "数値",
    "en": "Number"
  },
  "柱状图": {
    "ja": "棒グラフ",
    "en": "Bar chart"
  },
  "饼图": {
    "ja": "円グラフ",
    "en": "Pie chart"
  },
  "折线图": {
    "ja": "折れ線グラフ",
    "en": "Line chart"
  },
  "最多行数": {
    "ja": "最大行数",
    "en": "Maximum rows"
  },
  "限定显示列": {
    "ja": "表示する列",
    "en": "Visible columns"
  },
  "一行一个字段名；留空显示视图前 6 列。": {
    "ja": "1行につき1つのフィールド名。空欄で最初の6列。",
    "en": "One field per line; blank shows first six columns."
  },
  "记录列表设置": {
    "ja": "レコード一覧設定",
    "en": "Record list settings"
  },
  "正在读取表格字段…": {
    "ja": "テーブルのフィールドを読み込み中…",
    "en": "Loading table fields…"
  },
  "标题字段": {
    "ja": "タイトルフィールド",
    "en": "Title field"
  },
  "每条记录显示的主文字；留空用表格的标题字段。": {
    "ja": "各レコードの主テキスト。空欄でテーブルのタイトルフィールド。",
    "en": "Primary record text; blank uses table title field."
  },
  "附加显示字段": {
    "ja": "追加表示フィールド",
    "en": "Additional fields"
  },
  "一行一个字段名。": {
    "ja": "1行につき1つのフィールド名。",
    "en": "One field name per line."
  },
  "筛选字段": {
    "ja": "フィルターフィールド",
    "en": "Filter field"
  },
  "按单选 / 多选 / 勾选 / 文本字段筛选。": {
    "ja": "単一選択・複数選択・チェック・テキストで絞り込みます。",
    "en": "Filter by select, multi-select, checkbox or text."
  },
  "筛选值": {
    "ja": "フィルター値",
    "en": "Filter value"
  },
  "单选 / 多选填选项名；勾选填 true / false；文本按包含匹配。": {
    "ja": "選択項目名、チェックはtrue/false、テキストは部分一致。",
    "en": "Enter option names, true/false for checkboxes, or text substring."
  },
  "（任意）": {
    "ja": "（任意）",
    "en": "(Any)"
  },
  "日期字段": {
    "ja": "日付フィールド",
    "en": "Date field"
  },
  "配合下方日期范围，可做“今日日程”“本周到期”。": {
    "ja": "下の日付範囲と組み合わせて今日の予定や今週の期限を表示します。",
    "en": "Combine with date range to show today's schedule or due this week."
  },
  "日期范围": {
    "ja": "日付範囲",
    "en": "Date range"
  },
  "未来 7 天": {
    "ja": "今後7日間",
    "en": "Next 7 days"
  },
  "今天及以后": {
    "ja": "今日以降",
    "en": "Today and later"
  },
  "已过期": {
    "ja": "期限切れ",
    "en": "Expired"
  },
  "排序字段": {
    "ja": "並べ替えフィールド",
    "en": "Sort field"
  },
  "留空时按日期字段排序，再无则按更新时间倒序。": {
    "ja": "空欄なら日付フィールド、なければ更新日時の降順。",
    "en": "Blank sorts by date field, otherwise newest update first."
  },
  "排序方向": {
    "ja": "並べ替え順",
    "en": "Sort direction"
  },
  "升序": {
    "ja": "昇順",
    "en": "Ascending"
  },
  "降序": {
    "ja": "降順",
    "en": "Descending"
  },
  "多维": {
    "ja": "多次元テーブル",
    "en": "Duowei"
  },
  "微信": {
    "ja": "WeChat",
    "en": "WeChat"
  },
  "未找到批注中心命令，请确认手写批注插件已启用": {
    "ja": "注釈センターのコマンドが見つかりません。手書き注釈プラグインを確認してください。",
    "en": "Annotation center command not found. Check that the plugin is enabled."
  },
  "微信消息": {
    "ja": "WeChatメッセージ",
    "en": "WeChat message"
  },
  "未找到 WeChat2Ob 命令，请确认插件已启用": {
    "ja": "WeChat2Obのコマンドが見つかりません。有効化されているか確認してください。",
    "en": "WeChat2Ob command not found. Check that the plugin is enabled."
  },
  "聚合信息流（可选）": {
    "ja": "統合フィード（オプション）",
    "en": "Combined feed (optional)"
  },
  "把待办与日程、批注与复习、微信收件三个来源合成一条信息流；只想要一张卡片时用它，否则用上面三个独立组件。": {
    "ja": "タスクと予定、注釈と復習、WeChat受信箱を1つのフィードに集約します。",
    "en": "Combine tasks, annotations and WeChat inbox in a single feed."
  },
  "全部重点": {
    "ja": "すべての重要項目",
    "en": "All highlights"
  },
  "同步微信": {
    "ja": "WeChatを同期",
    "en": "Sync WeChat"
  },
  "批注中心": {
    "ja": "注釈センター",
    "en": "Annotation center"
  },
  "当前没有需要关注的信息": {
    "ja": "確認が必要な情報はありません",
    "en": "Nothing needs attention"
  },
  "显示来源": {
    "ja": "表示する情報源",
    "en": "Sources to display"
  },
  "多维表格信息": {
    "ja": "多次元テーブル情報",
    "en": "Duowei information"
  },
  "只提取有效记录，不嵌入表格界面。": {
    "ja": "有効なレコードのみ抽出し、テーブル画面は埋め込みません。",
    "en": "Extract relevant records without embedding the table."
  },
  "批注中心信息": {
    "ja": "注釈センター情報",
    "en": "Annotation center information"
  },
  "WeChat2Ob 信息": {
    "ja": "WeChat2Ob情報",
    "en": "WeChat2Ob information"
  },
  "显示已完成 / 已归档": {
    "ja": "完了・アーカイブ済みを表示",
    "en": "Show completed / archived"
  },
  "信息条数": {
    "ja": "表示件数",
    "en": "Number of items"
  },
  "多维表格 · 有效信息": {
    "ja": "多次元テーブル・有効な情報",
    "en": "Duowei · Relevant information"
  },
  "表格范围": {
    "ja": "テーブルの範囲",
    "en": "Table scope"
  },
  "留空扫描库内全部 .duowei（自动跳过备份表和微信收件箱表）；也可指定一张表或一个文件夹。提取逾期 / 今天 / 即将到期 / 进行中 / 最近更新的记录。": {
    "ja": "空欄ならすべての.duoweiを検索（バックアップとWeChat受信箱は除外）。テーブルやフォルダを指定してタスクを抽出できます。",
    "en": "Blank scans all .duowei tables excluding backups and WeChat inbox. Specify a table or folder to extract relevant tasks."
  },
  "留空 = 全库": {
    "ja": "空欄 = 保管庫全体",
    "en": "Blank = entire vault"
  },
  "完成状态": {
    "ja": "完了状態",
    "en": "Completed statuses"
  },
  "命中这些状态的记录默认不在首页出现。": {
    "ja": "指定状態のレコードは既定でホームに表示しません。",
    "en": "Records matching these statuses are hidden by default."
  },
  "批注插件 id": {
    "ja": "注釈プラグインID",
    "en": "Annotation plugin ID"
  },
  "批注中心数据目录": {
    "ja": "注釈センターデータフォルダ",
    "en": "Annotation center data directory"
  },
  "收藏卡片目录": {
    "ja": "お気に入りカードフォルダ",
    "en": "Favorite card directory"
  },
  "微信信息源": {
    "ja": "WeChatの情報源",
    "en": "WeChat source"
  },
  "优先读取 WeChat2Ob 的同步日志（含语音转写、附件、所在日记）；读不到时才从这张收件箱表格提取。": {
    "ja": "WeChat2Obの同期ログ（音声文字起こし・添付・日記）を優先し、読み込めない場合は受信箱テーブルを使用します。",
    "en": "Prefer WeChat2Ob sync logs (transcripts, attachments and daily notes), falling back to inbox table."
  },
  "文字": {
    "ja": "テキスト",
    "en": "Text"
  },
  "图片": {
    "ja": "画像",
    "en": "Image"
  },
  "语音": {
    "ja": "音声",
    "en": "Voice"
  },
  "视频": {
    "ja": "動画",
    "en": "Video"
  },
  "文件": {
    "ja": "ファイル",
    "en": "File"
  },
  "混合": {
    "ja": "混合",
    "en": "Mixed"
  },
  "其他": {
    "ja": "その他",
    "en": "Other"
  },
  "（空消息）": {
    "ja": "（空のメッセージ）",
    "en": "(Empty message)"
  },
  "未找到 WeChat2Ob 的命令，请确认插件已启用": {
    "ja": "WeChat2Obのコマンドが見つかりません。有効化を確認してください。",
    "en": "WeChat2Ob command not found. Check that the plugin is enabled."
  },
  "未找到多维表格的微信收件箱命令，请确认插件已启用": {
    "ja": "多次元テーブルのWeChat受信箱コマンドが見つかりません。プラグインを確認してください。",
    "en": "Duowei WeChat inbox command not found. Check that the plugin is enabled."
  },
  "标记失败": {
    "ja": "マークできませんでした",
    "en": "Marking failed"
  },
  "微信收件": {
    "ja": "WeChat受信箱",
    "en": "WeChat inbox"
  },
  "微信消息收件箱：今日 / 本周条数、待整理数、最近消息（文字 / 语音转写 / 图片缩略图）。自动识别多维表格内置的个人微信收件箱或 WeChat2Ob，可一键同步、标记已整理。": {
    "ja": "WeChat受信箱の今日・今週・未整理件数と最近のメッセージを表示します。多次元テーブルまたはWeChat2Obを自動認識し、同期・整理済み操作に対応。",
    "en": "WeChat inbox: today/week counts, pending items and recent messages. Detects Duowei inbox or WeChat2Ob, with sync and mark-as-organized actions."
  },
  "未读取到 WeChat2Ob 数据：请确认已安装并同步过消息，或在设置中指定 state 目录。": {
    "ja": "WeChat2Obデータがありません。インストール・同期するかstateフォルダを指定してください。",
    "en": "No WeChat2Ob data. Install and sync, or specify the state directory."
  },
  "未找到微信收件箱：请在多维表格里运行「创建个人微信收件箱表格」并同步，或安装 WeChat2Ob。": {
    "ja": "WeChat受信箱が見つかりません。多次元テーブルで受信箱を作成・同期するかWeChat2Obをインストールしてください。",
    "en": "WeChat inbox not found. Create and sync a Duowei inbox table, or install WeChat2Ob."
  },
  "立即同步": {
    "ja": "今すぐ同期",
    "en": "Sync now"
  },
  "创建微信收件箱表格": {
    "ja": "WeChat受信箱テーブルを作成",
    "en": "Create WeChat inbox table"
  },
  "打开收件箱": {
    "ja": "受信箱を開く",
    "en": "Open inbox"
  },
  "立即同步微信消息": {
    "ja": "WeChatメッセージを今すぐ同期",
    "en": "Sync WeChat messages now"
  },
  "今日消息": {
    "ja": "今日のメッセージ",
    "en": "Messages today"
  },
  "本周消息": {
    "ja": "今週のメッセージ",
    "en": "Messages this week"
  },
  "待整理": {
    "ja": "未整理",
    "en": "Pending"
  },
  "当前只显示待整理，点击显示全部": {
    "ja": "未整理のみ表示中。クリックして全件表示。",
    "en": "Showing pending only. Click to show all."
  },
  "点击只看待整理": {
    "ja": "クリックして未整理のみ表示",
    "en": "Click to show pending only"
  },
  "没有待整理的消息，收件箱已清空": {
    "ja": "未整理のメッセージはありません。",
    "en": "No pending messages; inbox is clear."
  },
  "还没有微信消息": {
    "ja": "WeChatメッセージがありません",
    "en": "No WeChat messages yet"
  },
  "标记为已整理": {
    "ja": "整理済みにする",
    "en": "Mark as organized"
  },
  "消息来源": {
    "ja": "メッセージの参照元",
    "en": "Message source"
  },
  "自动：多维表格内置的个人微信收件箱（表存在时）优先，否则 WeChat2Ob。": {
    "ja": "自動：多次元テーブルの個人WeChat受信箱を優先し、なければWeChat2Obを使用します。",
    "en": "Auto: prefer Duowei personal WeChat inbox, otherwise use WeChat2Ob."
  },
  "自动识别": {
    "ja": "自動認識",
    "en": "Auto-detect"
  },
  "多维表格 · 个人微信收件箱": {
    "ja": "多次元テーブル・個人WeChat受信箱",
    "en": "Duowei · Personal WeChat inbox"
  },
  "图片消息显示缩略图": {
    "ja": "画像メッセージのサムネイルを表示",
    "en": "Show image thumbnails"
  },
  "只显示待整理": {
    "ja": "未整理のみ表示",
    "en": "Show pending only"
  },
  "多维表格来源：状态为“待整理”的消息；点击「待整理」磁贴也可切换。": {
    "ja": "多次元テーブルの未整理メッセージのみ表示。未整理タイルでも切り替え可能。",
    "en": "For Duowei: show only pending messages; toggle using the Pending tile."
  },
  "只显示最近几天": {
    "ja": "直近何日分を表示するか",
    "en": "Show recent days"
  },
  "0 表示不限。": {
    "ja": "0は無制限。",
    "en": "0 means unlimited."
  },
  "消息类型（全不选 = 全部）": {
    "ja": "メッセージ種類（未選択ならすべて）",
    "en": "Message types (none selected = all)"
  },
  "多维表格插件 id": {
    "ja": "多次元テーブルプラグインID",
    "en": "Duowei plugin ID"
  },
  "默认 duowei-table-pro；表路径与字段映射从它的设置读取。": {
    "ja": "既定はduowei-table-pro。テーブルパスとフィールド対応をその設定から取得します。",
    "en": "Default: duowei-table-pro; read table path and field mapping from its settings."
  },
  "收件箱表格": {
    "ja": "受信箱テーブル",
    "en": "Inbox table"
  },
  "留空自动读多维表格设置（默认 多维表格/微信收件箱.duowei）。": {
    "ja": "空欄で多次元テーブルの設定を自動取得します。",
    "en": "Blank reads Duowei settings automatically."
  },
  "默认 wechat2ob；会读取该插件 data.json 里的收件目录、日记目录与表格设置。": {
    "ja": "既定はwechat2ob。data.jsonから受信箱・日記フォルダ・テーブル設定を取得します。",
    "en": "Default: wechat2ob; read inbox, daily note and table settings from data.json."
  },
  "同步日志目录": {
    "ja": "同期ログフォルダ",
    "en": "Sync log directory"
  },
  "留空自动使用插件目录下的 state。": {
    "ja": "空欄でプラグインフォルダのstateを使用。",
    "en": "Blank uses the plugin's state directory."
  },
  "主流媒体": {
    "ja": "ニュース・RSS",
    "en": "News and RSS"
  },
  "汇聚《求是》杂志、浙江宣传等主流权威媒体最新文章与重磅理论评论，支持在线阅读与一键剪藏到本地笔记。": {
    "ja": "『求是』、浙江宣伝などのメディアやRSSを集約し、オンライン閲覧とノートへの保存に対応します。",
    "en": "Aggregate articles from Qiushi, Zhejiang Propaganda and RSS feeds; read online and clip to local notes."
  },
  "正在获取最新文章…": {
    "ja": "最新記事を取得中…",
    "en": "Fetching latest articles…"
  },
  "刷新文章": {
    "ja": "記事を更新",
    "en": "Refresh articles"
  },
  "正在刷新最新订阅与主流媒体…": {
    "ja": "購読フィードとニュースを更新中…",
    "en": "Refreshing subscriptions and news…"
  },
  "搜索文章 / 作者 / 分类...": {
    "ja": "記事・著者・カテゴリを検索...",
    "en": "Search articles, authors or categories..."
  },
  "全部聚合": {
    "ja": "すべてのフィード",
    "en": "All feeds"
  },
  "全部其他订阅": {
    "ja": "その他の購読すべて",
    "en": "All other subscriptions"
  },
  "未加载到文章，请检查网络或点击刷新。": {
    "ja": "記事を読み込めません。ネット接続を確認するか更新してください。",
    "en": "No articles loaded. Check connection or refresh."
  },
  "立即刷新": {
    "ja": "今すぐ更新",
    "en": "Refresh now"
  },
  "订阅": {
    "ja": "購読",
    "en": "Subscription"
  },
  "🎙️ 播客": {
    "ja": "ポッドキャスト",
    "en": "Podcast"
  },
  "🎬 视频": {
    "ja": "動画",
    "en": "Video"
  },
  "封面": {
    "ja": "表紙画像",
    "en": "Cover"
  },
  "在新窗口打开原文": {
    "ja": "新しいウィンドウで原文を開く",
    "en": "Open original in new window"
  },
  "打开原文": {
    "ja": "原文を開く",
    "en": "Open original"
  },
  "已剪藏到笔记（点击打开）": {
    "ja": "ノートに保存済み（クリックして開く）",
    "en": "Clipped to note (click to open)"
  },
  "一键剪藏到笔记": {
    "ja": "ノートへ保存",
    "en": "Clip to note"
  },
  "内容频道与布局": {
    "ja": "チャンネルとレイアウト",
    "en": "Channels and layout"
  },
  "频道选择方式": {
    "ja": "チャンネル選択方法",
    "en": "Channel selector"
  },
  "下拉菜单最省空间且永不换行折叠；滚动胶囊以单行滑动展示。": {
    "ja": "ドロップダウンは省スペース、横スクロールタブは1行で表示します。",
    "en": "Dropdown saves space; scrolling tabs display in one row."
  },
  "下拉菜单（推荐，紧凑不换行）": {
    "ja": "ドロップダウン（推奨）",
    "en": "Dropdown (recommended)"
  },
  "横向滚动胶囊（单行）": {
    "ja": "横スクロールタブ（1行）",
    "en": "Horizontal scrolling tabs"
  },
  "默认显示频道": {
    "ja": "既定のチャンネル",
    "en": "Default channel"
  },
  "其他订阅": {
    "ja": "その他の購読",
    "en": "Other subscriptions"
  },
  "每批加载条数": {
    "ja": "一度に読み込む件数",
    "en": "Items per batch"
  },
  "下滑到底部会自动平滑加载下一批，直至浏览完全部文章。": {
    "ja": "最下部までスクロールすると次の記事を自動読み込みします。",
    "en": "Scrolling to the bottom loads the next batch automatically."
  },
  "启用《求是》杂志": {
    "ja": "『求是』を有効化",
    "en": "Enable Qiushi magazine"
  },
  "《求是》杂志目录 URL": {
    "ja": "『求是』の目次URL",
    "en": "Qiushi catalog URL"
  },
  "默认 2026 年目录；也可填写指定期号链接。": {
    "ja": "既定は2026年の目次。特定号のURLも指定できます。",
    "en": "Default: 2026 catalog; a specific issue URL is also accepted."
  },
  "启用浙江宣传": {
    "ja": "浙江宣伝を有効化",
    "en": "Enable Zhejiang Propaganda"
  },
  "浙江宣传专栏 URL": {
    "ja": "浙江宣伝のコラムURL",
    "en": "Zhejiang Propaganda column URL"
  },
  "一键剪藏到本地笔记": {
    "ja": "ローカルノートへの保存",
    "en": "Clip to local notes"
  },
  "启用一键剪藏": {
    "ja": "ワンクリック保存を有効化",
    "en": "Enable one-click clipping"
  },
  "在文章右侧显示剪藏按钮，一键抓取正文并在库内生成 Markdown 笔记。": {
    "ja": "記事の右側に保存ボタンを表示し、本文を取得してMarkdownノートを作成します。",
    "en": "Show a clip button beside articles to fetch content and create a Markdown note."
  },
  "剪藏目标文件夹": {
    "ja": "保存先フォルダ",
    "en": "Clipping destination"
  },
  "剪藏的文章将自动保存到该文件夹内，自动生成 Frontmatter 元数据。": {
    "ja": "保存した記事を指定フォルダに格納し、frontmatterを生成します。",
    "en": "Save clipped articles in this folder with generated frontmatter."
  },
  "自定义 RSS / OPML 订阅管理": {
    "ja": "カスタムRSS・OPML購読管理",
    "en": "Custom RSS / OPML subscriptions"
  },
  "追加导入全部": {
    "ja": "すべて追加インポート",
    "en": "Append all"
  },
  "未能从该文件中解析出有效的 OPML 订阅源。": {
    "ja": "有効なOPML購読情報を解析できませんでした。",
    "en": "No valid OPML subscriptions found in the file."
  },
  "📥 导入 OPML 文件": {
    "ja": "OPMLファイルをインポート",
    "en": "Import OPML file"
  },
  "⚡ 载入桌面 follow.opml": {
    "ja": "デスクトップのfollow.opmlを読み込む",
    "en": "Load desktop follow.opml"
  },
  "读取桌面上的 follow.opml 并快速导入": {
    "ja": "デスクトップのfollow.opmlを読み込んでインポート",
    "en": "Read and import follow.opml from desktop"
  },
  "桌面暂未检测到 follow.opml，请使用「导入 OPML 文件」手动选择。": {
    "ja": "follow.opmlが見つかりません。OPMLファイルのインポートから選択してください。",
    "en": "follow.opml not found. Use Import OPML file to select it manually."
  },
  "📋 粘贴代码导入": {
    "ja": "コードを貼り付けてインポート",
    "en": "Paste code to import"
  },
  "粘贴 OPML XML 代码": {
    "ja": "OPML XMLを貼り付け",
    "en": "Paste OPML XML"
  },
  "解析并导入": {
    "ja": "解析してインポート",
    "en": "Parse and import"
  },
  "未能解析出有效的 OPML 订阅源。": {
    "ja": "有効なOPML購読情報がありません。",
    "en": "No valid OPML subscriptions found."
  },
  "📤 导出 OPML 文件": {
    "ja": "OPMLファイルをエクスポート",
    "en": "Export OPML file"
  },
  "当前没有任何自定义订阅源可导出。": {
    "ja": "エクスポートできるカスタム購読がありません。",
    "en": "No custom subscriptions to export."
  },
  "当前暂无自定义订阅源。可点击上方按钮导入 OPML 文件，或点击下方「＋ 添加自定义源」手动添加。": {
    "ja": "カスタム購読がありません。上のボタンでOPMLをインポートするか、下から購読を追加してください。",
    "en": "No custom subscriptions. Import an OPML file above or add a custom feed below."
  },
  "全部暂停": {
    "ja": "すべて停止",
    "en": "Pause all"
  },
  "全部启用": {
    "ja": "すべて有効化",
    "en": "Enable all"
  },
  "删除分类": {
    "ja": "カテゴリを削除",
    "en": "Delete category"
  },
  "确认删除": {
    "ja": "削除を確認",
    "en": "Confirm deletion"
  },
  "启用/停用此源": {
    "ja": "このフィードを有効・無効化",
    "en": "Enable / disable this feed"
  },
  "媒体名称": {
    "ja": "メディア名",
    "en": "Feed name"
  },
  "RSS 地址": {
    "ja": "RSS URL",
    "en": "RSS URL"
  },
  "删除此订阅源": {
    "ja": "この購読を削除",
    "en": "Delete this subscription"
  },
  "＋ 添加自定义订阅源": {
    "ja": "＋ カスタム購読を追加",
    "en": "+ Add custom subscription"
  },
  "清空全部源": {
    "ja": "すべての購読を消去",
    "en": "Clear all feeds"
  },
  "清空全部自定义订阅源？": {
    "ja": "カスタム購読をすべて消去しますか？",
    "en": "Clear all custom subscriptions?"
  },
  "清空全部": {
    "ja": "すべて消去",
    "en": "Clear all"
  },
  "只看集合「{name}」": {
    "ja": "コレクション「{name}」のみ",
    "en": "Only collection “{name}”"
  },
  "已掌握 · 共 {count} 题": {
    "ja": "習得済み・全 {count} 問",
    "en": "Mastered · {count} questions total"
  },
  "开始今日复习 · {count}": {
    "ja": "今日の復習を開始・{count}",
    "en": "Start today's review · {count}"
  },
  "今日已复习 {done} 次，还有 {due} 题到期": {
    "ja": "今日の復習 {done} 回、残り {due} 問",
    "en": "Reviewed {done} today; {due} questions due"
  },
  "遗忘 {count} 次": {
    "ja": "忘却 {count} 回",
    "en": "Forgotten {count} times"
  },
  "收件箱 {inbox} · 待复习 {due}": {
    "ja": "受信箱 {inbox}・復習 {due}",
    "en": "Inbox {inbox} · Review {due}"
  },
  "{tables} 张表格 · {count} 条": {
    "ja": "{tables} テーブル・{count} 件",
    "en": "{tables} tables · {count} items"
  },
  "文件夹「{folder}」里没有 .duowei 表格": {
    "ja": "フォルダ「{folder}」に.duoweiテーブルがありません",
    "en": "No .duowei tables in “{folder}”"
  },
  "表格不存在：{path}": {
    "ja": "テーブルが見つかりません：{path}",
    "en": "Table not found: {path}"
  },
  "{name} · {count} 条": {
    "ja": "{name}・{count} 件",
    "en": "{name} · {count} records"
  },
  "显示「{label}」": {
    "ja": "「{label}」を表示",
    "en": "Show “{label}”"
  },
  "一行一个字段名，可选：{fields}": {
    "ja": "1行につき1つのフィールド名。選択肢：{fields}",
    "en": "One field per line. Available: {fields}"
  },
  "{count} 个附件": {
    "ja": "添付 {count} 件",
    "en": "{count} attachments"
  },
  "打开今日收件笔记（{path}）": {
    "ja": "今日の受信ノートを開く（{path}）",
    "en": "Open today's inbox note ({path})"
  },
  "打开收件箱表格（{path}）": {
    "ja": "受信箱テーブルを開く（{path}）",
    "en": "Open inbox table ({path})"
  },
  "最近 {days} 天没有微信消息": {
    "ja": "直近 {days} 日間にWeChatメッセージはありません",
    "en": "No WeChat messages in the last {days} days"
  },
  "打开剪藏文件夹（{path}）": {
    "ja": "保存先フォルダを開く（{path}）",
    "en": "Open clipping folder ({path})"
  },
  "未找到与“{query}”相关的订阅文章": {
    "ja": "「{query}」に一致する記事がありません",
    "en": "No articles matching “{query}”"
  },
  "作者：{author}": {
    "ja": "著者：{author}",
    "en": "Author: {author}"
  },
  "已剪藏：{path}（点击打开）": {
    "ja": "保存済み：{path}（クリックして開く）",
    "en": "Clipped: {path} (click to open)"
  },
  "已剪藏文章：《{title}》": {
    "ja": "記事を保存しました：「{title}」",
    "en": "Clipped article: “{title}”"
  },
  "剪藏失败：{error}": {
    "ja": "保存に失敗しました：{error}",
    "en": "Clipping failed: {error}"
  },
  "下滑自动加载 · 或点击加载更多（已显 {shown} / 共 {total} 篇）": {
    "ja": "スクロールまたはクリックで続けて読み込む（{shown}/{total} 件）",
    "en": "Scroll or click to load more ({shown}/{total} articles)"
  },
  "— 已显示全部 {count} 篇文章 —": {
    "ja": "— 全 {count} 件の記事を表示済み —",
    "en": "— All {count} articles shown —"
  },
  "解析成功：发现 {count} 个订阅源": {
    "ja": "解析成功：{count} 件の購読を検出",
    "en": "Parsed {count} subscriptions"
  },
  "已成功导入 {count} 个新订阅源！": {
    "ja": "新規購読を {count} 件インポートしました",
    "en": "Imported {count} new subscriptions"
  },
  "已成功导出 {count} 个订阅源至 OPML 文件": {
    "ja": "{count} 件の購読をOPMLにエクスポートしました",
    "en": "Exported {count} subscriptions to OPML"
  },
  "{count} 个源": {
    "ja": "{count} フィード",
    "en": "{count} feeds"
  },
  "删除分类「{name}」？": {
    "ja": "カテゴリ「{name}」を削除しますか？",
    "en": "Delete category “{name}”?"
  },
  "此操作将移除该分类下的全部 {count} 个订阅源。": {
    "ja": "このカテゴリの購読 {count} 件をすべて削除します。",
    "en": "Remove all {count} subscriptions in this category."
  },
  "确定要彻底删除现有的 {count} 个自定义订阅源吗？此操作无法撤销。": {
    "ja": "既存のカスタム購読 {count} 件を完全に削除しますか？取り消せません。",
    "en": "Permanently delete all {count} custom subscriptions? This cannot be undone."
  },
  "欢迎回来": {
    "ja": "おかえりなさい",
    "en": "Welcome back"
  },
  "产品发布": {
    "ja": "目標日",
    "en": "Target date"
  },
  "今日任务看板": {
    "ja": "今日のタスクボード",
    "en": "Today's task board"
  },
  "早起": {
    "ja": "早起き",
    "en": "Wake up early"
  },
  "运动": {
    "ja": "運動",
    "en": "Exercise"
  },
  "阅读": {
    "ja": "読書",
    "en": "Read"
  },
  "复盘": {
    "ja": "振り返り",
    "en": "Reflect"
  },
  "慢慢来，比较快。": {
    "ja": "焦らず進むことが、近道になる。",
    "en": "Slow and steady is often faster."
  },
  "种一棵树最好的时间是十年前，其次是现在。": {
    "ja": "木を植える最良の時期は10年前。次に良いのは今。",
    "en": "The best time to plant a tree was ten years ago; the next best time is now."
  },
  "日拱一卒，功不唐捐。": {
    "ja": "毎日の小さな努力は無駄にならない。",
    "en": "Small daily efforts are never wasted."
  },
  "把简单的事做到极致，就是不简单。": {
    "ja": "簡単なことを極めるのは、決して簡単ではない。",
    "en": "Doing simple things exceptionally well is not simple."
  },
  "不积跬步，无以至千里。": {
    "ja": "小さな一歩を積み重ねなければ、遠くへは行けない。",
    "en": "A long journey requires many small steps."
  },
  "记录是为了更好地遗忘，也为了更好地记起。": {
    "ja": "記録するのは、忘れるためでもあり、思い出すためでもある。",
    "en": "We record things both to let go and to remember."
  },
  "今天也要好好生活呀。": {
    "ja": "今日も一日を大切に。",
    "en": "Make the most of today."
  },
  "例如：安吉、平谷、朝阳；重名时写“辽宁 朝阳”。留空不显示天气。": {
    "ja": "例：安吉、平谷、朝陽。同名の場合は省名を付けてください。空欄なら天気を表示しません。",
    "en": "Examples: Anji, Pinggu, Chaoyang; add the province if ambiguous. Blank hides weather."
  },
  "例如：Tokyo、北京，或直接填坐标“30.63,119.71”。留空不显示天气。": {
    "ja": "例：Tokyo、Naha、または座標「26.21,127.68」。空欄なら天気を表示しません。",
    "en": "Examples: Tokyo, Naha, or coordinates “26.21,127.68”. Blank hides weather."
  },
  "例如：安吉、东城；重名时写“湖州 安吉”。留空不显示天气。": {
    "ja": "例：安吉、東城。同名の場合は都市名を付けてください。空欄なら天気を表示しません。",
    "en": "Examples: Anji, Dongcheng; add the city if ambiguous. Blank hides weather."
  },
  "休息": {
    "ja": "休憩",
    "en": "Break"
  },
  "下一个番茄已开始": {
    "ja": "次の集中セッションを開始しました",
    "en": "Next focus session started"
  },
  "，已开始计时": {
    "ja": "（計時開始）",
    "en": " (timer started)"
  },
  " · 已暂停": {
    "ja": "・一時停止中",
    "en": " · Paused"
  },
  "脚本未导出有效的组件对象（需 module.exports = { ... } 或 return { ... }）": {
    "ja": "スクリプトが有効なウィジェットをエクスポートしていません（module.exports または return が必要）。",
    "en": "Script did not export a valid widget (use module.exports or return)."
  },
  "组件缺少 name 显示名称": {
    "ja": "ウィジェットの表示名nameがありません",
    "en": "Widget is missing its name"
  },
  "组件缺少 render(body, ctx) 渲染函数": {
    "ja": "render(body, ctx) 関数がありません",
    "en": "Widget is missing its render(body, ctx) function"
  },
  "在此粘贴 module.exports = { kind: 'my-widget', ... } 代码...": {
    "ja": "ここに module.exports = { kind: 'my-widget', ... } のコードを貼り付け...",
    "en": "Paste module.exports = { kind: 'my-widget', ... } code here..."
  },
  "《求是》杂志": {
    "ja": "『求是』誌",
    "en": "Qiushi magazine"
  },
  "浙江宣传": {
    "ja": "浙江宣伝",
    "en": "Zhejiang Propaganda"
  },
  "未分类": {
    "ja": "未分類",
    "en": "Uncategorized"
  },
  "暂无信息；未就绪：": {
    "ja": "情報なし・未接続：",
    "en": "No information; not ready: "
  },
  "新建题目": {
    "ja": "問題を作成",
    "en": "Create question"
  },
  "1月": {
    "ja": "1月",
    "en": "Jan"
  },
  "2月": {
    "ja": "2月",
    "en": "Feb"
  },
  "3月": {
    "ja": "3月",
    "en": "Mar"
  },
  "4月": {
    "ja": "4月",
    "en": "Apr"
  },
  "5月": {
    "ja": "5月",
    "en": "May"
  },
  "6月": {
    "ja": "6月",
    "en": "Jun"
  },
  "7月": {
    "ja": "7月",
    "en": "Jul"
  },
  "8月": {
    "ja": "8月",
    "en": "Aug"
  },
  "9月": {
    "ja": "9月",
    "en": "Sep"
  },
  "10月": {
    "ja": "10月",
    "en": "Oct"
  },
  "11月": {
    "ja": "11月",
    "en": "Nov"
  },
  "12月": {
    "ja": "12月",
    "en": "Dec"
  },
  "体感 {feels}°{range} · {city}": {
    "ja": "体感 {feels}°{range}・{city}",
    "en": "Feels like {feels}°{range} · {city}"
  },
  "已耕耘知识花园 {count} 天": {
    "ja": "知識の庭を育てて {count} 日",
    "en": "Growing your knowledge garden for {count} days"
  },
  "起算日 {date}": {
    "ja": "起算日 {date}",
    "en": "Since {date}"
  },
  "{label}已过去 {count} 天": {
    "ja": "{label} から {count} 日経過",
    "en": "{count} days since {label}"
  },
  "{label}已逾期 {count} 天": {
    "ja": "{label} の期限を {count} 日超過",
    "en": "{label} overdue by {count} days"
  },
  "{label}就是今天": {
    "ja": "{label} は今日です",
    "en": "{label} is today"
  },
  "距{label}还有 {count} 天": {
    "ja": "{label} まであと {count} 日",
    "en": "{count} days until {label}"
  },
  "{month}月{day}日": {
    "ja": "{month}月{day}日",
    "en": "{month}/{day}"
  },
  "{label} · 已暂停": {
    "ja": "{label}・一時停止中",
    "en": "{label} · Paused"
  },
  "{label}中": {
    "ja": "{label}中",
    "en": "{label} in progress"
  },
  "第 {current}/{total} 个": {
    "ja": "{current}/{total} 回目",
    "en": "Session {current}/{total}"
  },
  "{label} {count} 分钟": {
    "ja": "{label} {count} 分",
    "en": "{label} {count} min"
  },
  "今日 {count} 🍅": {
    "ja": "今日 {count} 🍅",
    "en": "Today {count} 🍅"
  },
  "{time}更新{issue}": {
    "ja": "{time}更新{issue}",
    "en": "Updated {time}{issue}"
  },
  "当前共有 {count} 处页面正在使用此组件。如果不勾选，卡片将保留并显示为「等待插件」占位卡片。": {
    "ja": "現在 {count} 箇所で使用されています。選択しない場合はカードがプラグイン待機中の状態で残ります。",
    "en": "Used in {count} locations. If unchecked, cards remain as waiting-for-plugin placeholders."
  },
  "加载自定义组件失败: {name}\\n{error}": {
    "ja": "カスタムウィジェットの読み込みに失敗しました：{name}\\n{error}",
    "en": "Failed to load custom widget: {name}\\n{error}"
  },
  "页面 {index}": {
    "ja": "ページ {index}",
    "en": "Page {index}"
  },
  "{label}批注": {
    "ja": "{label}の注釈",
    "en": "{label} annotation"
  },
  "包含分类：{summary}。\\n\\n选择“追加导入”将新增至现有列表；选择“覆盖导入”将替换现有列表。": {
    "ja": "カテゴリ：{summary}。\\n\\n追加インポートは既存リストに追加し、上書きインポートは既存リストを置き換えます。",
    "en": "Categories: {summary}.\\n\\nAppend adds to the existing list; overwrite replaces it."
  },
  "番茄完成！{break} {minutes} 分钟{started}": {
    "ja": "集中時間終了！{break} {minutes} 分{started}",
    "en": "Focus complete! {break} {minutes} min{started}"
  },
  "休息结束，{next}": {
    "ja": "休憩終了。{next}",
    "en": "Break finished. {next}"
  },
  "开始下一个 {minutes} 分钟的番茄吧": {
    "ja": "次の {minutes} 分の集中を開始してください。",
    "en": "Start the next {minutes}-minute focus session."
  },
  "番茄时钟：上次的{phase}已到点。{text}": {
    "ja": "ポモドーロ：前回の{phase}が終了しました。{text}",
    "en": "Pomodoro: previous {phase} session ended. {text}"
  },
  "{ready}/{total} 个来源就绪": {
    "ja": "{ready}/{total} の情報源が利用可能",
    "en": "{ready}/{total} sources ready"
  },
  " · {count} 待复习": {
    "ja": "・復習 {count} 件",
    "en": " · {count} due for review"
  },
  "{today} 今日 · {week} 本周": {
    "ja": "今日 {today}・今週 {week}",
    "en": "Today {today} · This week {week}"
  },
  " · 待整理 {count}": {
    "ja": "・未整理 {count}",
    "en": " · Pending {count}"
  },
  "今日 {today} · 本周 {week}{pending}": {
    "ja": "今日 {today}・今週 {week}{pending}",
    "en": "Today {today} · This week {week}{pending}"
  },
  "示例时钟与问候": {
    "ja": "サンプル時計と挨拶",
    "en": "Demo clock and greeting"
  },
  "展示动态走动的当前时间与温馨问候语（自定义组件示例）": {
    "ja": "現在時刻と挨拶を表示するカスタムウィジェットのサンプル",
    "en": "Custom widget example displaying current time and a greeting"
  },
  "欢迎使用 Home Pages": {
    "ja": "Home Pagesへようこそ",
    "en": "Welcome to Home Pages"
  },
  "刷新问候": {
    "ja": "挨拶を更新",
    "en": "Refresh greeting"
  },
  "今天也要元气满满！": {
    "ja": "今日も元気に過ごしましょう。",
    "en": "Have a great day!"
  },
  "保持专注，创造价值": {
    "ja": "集中して価値を生み出そう。",
    "en": "Stay focused and create value."
  },
  "千里之行，始于足下": {
    "ja": "千里の道も一歩から。",
    "en": "A journey of a thousand miles begins with a single step."
  },
  "享受当下的宁静与思考": {
    "ja": "今この瞬間の静けさと思考を大切に。",
    "en": "Enjoy this moment of quiet reflection."
  },
  "卡片上方显示的文本": {
    "ja": "カード上部に表示するテキスト",
    "en": "Text at the top of the card"
  },
  "显示秒数": {
    "ja": "秒を表示",
    "en": "Show seconds"
  },
  "是否在时钟末尾显示秒数": {
    "ja": "時計に秒を表示するかどうか",
    "en": "Whether to display seconds"
  }
} as const;

type MessageKey = keyof typeof messages;
type Params = Record<string, string | number>;

export function translateForLanguage(languageCode: string, key: MessageKey, params: Params = {}): string {
  const language = languageCode.toLowerCase();
  const message = language.startsWith("zh") ? key : language.startsWith("ja") ? messages[key].ja : messages[key].en;
  return message.replace(/\{(\w+)\}/g, (match, name: string) => Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match);
}

export function translate(key: MessageKey, params: Params = {}): string {
  return translateForLanguage(typeof getLanguage === "function" ? (getLanguage() || "en") : "zh", key, params);
}
