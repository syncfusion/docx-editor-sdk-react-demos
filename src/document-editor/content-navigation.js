"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var data_1 = require("./data");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
var PARAGRAPHS = [
    {
        bookmark: "Para_Bookmark_1",
        text: "While most adore their fluffy fur and round heads, which help give them their cuddly bear quality, others are fascinated by the many mysteries of the giant panda.",
        color: '#ec4899'
    },
    {
        bookmark: "Para_Bookmark_2",
        text: "DNA analysis has put one mystery to rest. It has revealed that while the red panda is a distant relation, the giant panda's closest relative is the spectacled bear from South America.",
        color: '#3b82f6'
    },
    {
        bookmark: "Para_Bookmark_3",
        text: "Researchers have recently discovered that the gene responsible for tasting savory or umami flavors, such as meat, is inactive in giant pandas.",
        color: '#22c55e'
    }
];
var ContentNavigation = /** @class */ (function (_super) {
    __extends(ContentNavigation, _super);
    function ContentNavigation(props) {
        var _this = _super.call(this, props) || this;
        _this.docxEditorRef = React.createRef();
        _this.hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
        _this.onCreate = function () {
            if (!_this.docxEditorRef.current)
                return;
            _this.docxEditorRef.current.documentEditor.open(JSON.stringify(data_1.weblayout));
            _this.docxEditorRef.current.documentEditor.documentName = "Content Navigation";
            _this.docxEditorRef.current.documentEditorSettings.showRuler = true;
            _this.docxEditorRef.current.documentEditorSettings.showNavigationPane = false;
            _this.docxEditorRef.current.documentEditor.pageOutline = "#E0E0E0";
            _this.docxEditorRef.current.documentEditor.acceptTab = true;
            _this.docxEditorRef.current.documentEditor.resize();
            if (_this.titleBar)
                _this.titleBar.updateDocumentTitle();
            _this.docxEditorRef.current.documentChange = function () {
                _this.docxEditorRef.current.documentEditor.focusIn();
            };
        };
        _this.renderComplete = function () {
            _this.titleBar = new title_bar_1.TitleBar(document.getElementById("documenteditor_titlebar"), _this.docxEditorRef.current.documentEditor, true);
            _this.titleBar.showButtons(false);
        };
        _this.getPreview = function (text) {
            return text.split(" ").slice(0, 8).join(" ") + "...";
        };
        _this.createBookmarks = function () {
            var _a;
            var editor = (_a = _this.docxEditorRef.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
            if (!editor) {
                return;
            }
            var data = [];
            PARAGRAPHS.forEach(function (item) {
                editor.search.findAll(item.text);
                var results = editor.search.searchResults;
                if (results.length > 0) {
                    editor.search.searchResults.index = 0;
                    var pageNumber = editor.selection.startPage;
                    editor.selection.characterFormat.highlightColor =
                        "Yellow";
                    editor.editor.insertBookmark(item.bookmark);
                    data.push({
                        bookmark: item.bookmark,
                        pageNumber: pageNumber,
                        preview: _this.getPreview(item.text),
                        color: item.color
                    });
                }
                results.clear();
            });
            editor.selection.moveToDocumentStart();
            editor.isReadOnly = true;
            _this.setState({
                findings: data
            });
        };
        _this.navigateToBookmark = function (bookmark, index) {
            var _a;
            var editor = (_a = _this.docxEditorRef.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
            if (!editor) {
                return;
            }
            editor.selection.selectBookmark(bookmark);
            _this.setState({
                activeIndex: index
            });
        };
        _this.nextHighlight = function () {
            if (_this.state.findings.length === 0) {
                return;
            }
            var nextIndex = (_this.state.activeIndex + 1) % _this.state.findings.length;
            _this.navigateToBookmark(_this.state.findings[nextIndex].bookmark, nextIndex);
        };
        _this.fileMenuItemClick = function (args) {
            if (args.item.id) {
                var value = args.item.id;
                var sampleName = _this.docxEditorRef.current.documentEditor.documentName === '' ? 'sample' : _this.docxEditorRef.current.documentEditor.documentName;
                switch (value) {
                    case 'docx':
                        _this.docxEditorRef.current.documentEditor.save(sampleName, 'Docx');
                        break;
                    case 'sfdt':
                        _this.docxEditorRef.current.documentEditor.save(sampleName, 'Sfdt');
                        break;
                    case 'text':
                        _this.docxEditorRef.current.documentEditor.save(sampleName, 'Txt');
                        break;
                    case 'dotx':
                        _this.docxEditorRef.current.documentEditor.save(sampleName, 'Dotx');
                        break;
                    case 'pdf':
                        _this.formatSave('Pdf');
                        break;
                    case 'html':
                        _this.formatSave('Html');
                        break;
                    case 'odt':
                        _this.formatSave('Odt');
                        break;
                    case 'md':
                        _this.formatSave('Md');
                        break;
                    case 'rtf':
                        _this.formatSave('Rtf');
                        break;
                    case 'wordml':
                        _this.formatSave('Xml');
                        break;
                }
            }
        };
        _this.formatSave = function (type) {
            (0, ej2_popups_1.createSpinner)({
                target: document.getElementById('container')
            });
            (0, ej2_popups_1.showSpinner)(document.getElementById('container'));
            var format = type;
            var url = _this.docxEditorRef.current.documentEditor.serviceUrl + 'Export';
            var http = new XMLHttpRequest();
            http.open('POST', url);
            http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            http.responseType = 'blob';
            var sfdt = {
                Content: _this.docxEditorRef.current.documentEditor.serialize(),
                Filename: _this.docxEditorRef.current.documentEditor.documentName,
                Format: '.' + format,
            };
            http.onload = function () {
                if (http.status === 200) {
                    var responseData = http.response;
                    var blobUrl = URL.createObjectURL(responseData);
                    var downloadLink = document.createElement('a');
                    downloadLink.href = blobUrl;
                    downloadLink.download = _this.docxEditorRef.current.documentEditor.documentName + '.' + format.toLowerCase();
                    document.body.appendChild(downloadLink);
                    (0, ej2_popups_1.hideSpinner)(document.getElementById('container'));
                    downloadLink.click();
                    document.body.removeChild(downloadLink);
                    URL.revokeObjectURL(blobUrl);
                }
                else {
                    console.error('Request failed with status:', http.status);
                    (0, ej2_popups_1.hideSpinner)(document.getElementById('container'));
                }
            };
            http.send(JSON.stringify(sfdt));
        };
        _this.state = {
            activeIndex: 0,
            findings: [],
            selectedText: ""
        };
        return _this;
    }
    ContentNavigation.prototype.componentDidMount = function () {
        var _this = this;
        this.renderComplete();
        this.createBookmarksTimer = setTimeout(function () {
            _this.createBookmarks();
        }, 500);
    };
    ContentNavigation.prototype.componentWillUnmount = function () {
        if (this.createBookmarksTimer) {
            clearTimeout(this.createBookmarksTimer);
        }
    };
    ContentNavigation.prototype.render = function () {
        var _this = this;
        var _a = this.state, activeIndex = _a.activeIndex, findings = _a.findings;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: "col-lg-9 control-section" },
                React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: this.docxEditorRef, height: "100%", toolbarMode: "Ribbon", serviceUrl: this.hostUrl, enableToolbar: true, created: this.onCreate, fileMenuItems: ['New', 'Open', {
                                text: 'Export',
                                id: 'custom_item',
                                iconCss: 'e-icons e-export',
                                items: [
                                    { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                                    { id: 'docx', text: 'Word Document (*.docx)' },
                                    { id: 'dotx', text: 'Word Template (*.dotx)' },
                                    { id: 'text', text: 'Plain Text (*.txt)' },
                                    { id: 'pdf', text: 'PDF (*.pdf)' },
                                    { id: 'html', text: 'HyperText Markup Language (*.html)' },
                                    { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                                    { id: 'md', text: 'Markdown (*.md)' },
                                    { id: 'odt', text: 'OpenDocument Text (*.odt)' },
                                    { id: 'wordml', text: 'Word XML Document (*.xml)' }
                                ]
                            }, 'Print'], fileMenuItemClick: this.fileMenuItemClick }))),
            React.createElement("div", { className: "col-lg-3", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                React.createElement("div", { className: "property-panel-header" }, "Findings in document"),
                React.createElement("table", { id: "property", title: "Content Navigation" },
                    React.createElement("tbody", null,
                        React.createElement("tr", null,
                            React.createElement("td", null,
                                React.createElement("div", { style: { paddingBottom: '10px' } },
                                    React.createElement("b", null,
                                        findings.length,
                                        " hits")))),
                        React.createElement("tr", null,
                            React.createElement("td", null,
                                React.createElement("div", { style: { height: '250px', overflow: 'auto', border: '1px solid #ddd', padding: '10px' } }, findings.map(function (item, index) { return (React.createElement("div", { key: item.bookmark, style: {
                                        padding: '8px',
                                        marginBottom: '8px',
                                        backgroundColor: activeIndex === index ? '#f0f0f0' : '#fff',
                                        border: '1px solid #e0e0e0',
                                        borderRadius: '4px',
                                        cursor: 'pointer'
                                    }, onClick: function () {
                                        return _this.navigateToBookmark(item.bookmark, index);
                                    } },
                                    React.createElement("span", { style: { backgroundColor: item.color,
                                            top: '14px',
                                            left: '0px',
                                            width: '4px',
                                            height: '48px',
                                            borderRadius: '4px' }, "aria-hidden": "true" }),
                                    React.createElement("div", { style: { fontWeight: '600', marginBottom: '4px' } },
                                        "Page ",
                                        item.pageNumber),
                                    React.createElement("div", { style: { fontSize: '12px', color: '#666' } }, item.preview))); })))),
                        React.createElement("tr", null,
                            React.createElement("td", null,
                                React.createElement("div", { style: { paddingTop: '10px' } },
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "nextHighlight", onClick: this.nextHighlight.bind(this) }, "Next Highlight"))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example demonstrates how to highlight content in a DOCX Editor and navigate between highlighted occurrences through an interactive content navigation experience.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This example showcases content navigation capabilities in the Document Editor, including:"),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Find and highlight content in the document."),
                    React.createElement("li", null, "Create bookmarks and navigate between findings."),
                    React.createElement("li", null, "View findings with page numbers and previews in a navigation pane.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/bookmark#select-and-navigate-to-a-bookmark", rel: "noopener noreferrer" }, "Content Navigation in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page.")),
            React.createElement("style", null, "\n            .property-panel-header{\n                padding-left: 18px;\n                padding-bottom: 0px;\n                border-left: 1px solid #e5e7eb;\n            }\n\n            .findings-panel {\n                box-sizing: border-box;\n                display: flex;\n                flex: 0 0 300px;\n                flex-direction: column;\n                width: 100%;\n                height: calc(100vh - 150px);\n                padding: 0px 18px;\n                overflow-y: auto;\n                border-left: 1px solid #e5e7eb;\n            }\n          ")));
    };
    return ContentNavigation;
}(React.Component));
exports.default = ContentNavigation;
