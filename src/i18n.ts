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
  }
} as const;

type MessageKey = keyof typeof messages;
type Params = Record<string, string | number>;

export function translate(key: MessageKey, params: Params = {}): string {
  const language = typeof getLanguage === "function" ? getLanguage().toLowerCase() : "zh";
  const message = language.startsWith("zh") ? key : language.startsWith("ja") ? messages[key].ja : messages[key].en;
  return message.replace(/\{(\w+)\}/g, (match, name: string) => Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match);
}
