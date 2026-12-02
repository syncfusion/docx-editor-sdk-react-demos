"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var sample_base_1 = require("../common/sample-base");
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
        text: "The giant panda, which only lives in China outside of captivity, has captured the hearts of people of all ages across the globe.",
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
// tslint:disable:max-line-length
var ContentNavigationFunctional = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        renderComplete();
    }, []);
    var _a = (0, react_1.useState)(0), activeIndex = _a[0], setActiveIndex = _a[1];
    var _b = (0, react_1.useState)([]), findings = _b[0], setFindings = _b[1];
    var bookmarkRef = (0, react_1.useRef)("");
    var hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    var docxEditorRef = (0, react_1.useRef)(null);
    var titleBar;
    var onCreate = function () {
        if (!docxEditorRef.current)
            return;
        docxEditorRef.current.documentEditor.open(JSON.stringify(data_1.weblayout));
        docxEditorRef.current.documentEditor.documentName = "Content Navigation";
        docxEditorRef.current.documentEditorSettings.showRuler = true;
        docxEditorRef.current.documentEditorSettings.showNavigationPane = false;
        docxEditorRef.current.documentEditor.pageOutline = "#E0E0E0";
        docxEditorRef.current.documentEditor.acceptTab = true;
        docxEditorRef.current.documentEditor.resize();
        if (titleBar)
            titleBar.updateDocumentTitle();
        docxEditorRef.current.documentChange = function () {
            docxEditorRef.current.documentEditor.focusIn();
        };
    };
    var renderComplete = function () {
        // isShareNeeded=true hides the 'Open' button in the title bar while keeping
        // 'Download' (Export) and 'Print' visible — same as the Advanced Exporting sample.
        titleBar = new title_bar_1.TitleBar(document.getElementById("documenteditor_titlebar"), docxEditorRef.current.documentEditor, true);
    };
    var fileMenuItemClick = function (args) {
        if (args.item.id) {
            var value = args.item.id;
            var sampleName = docxEditorRef.current.documentEditor.documentName === '' ? 'sample' : docxEditorRef.current.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    docxEditorRef.current.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    docxEditorRef.current.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    docxEditorRef.current.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    docxEditorRef.current.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    formatSaveLocal('Pdf');
                    break;
                case 'html':
                    formatSaveLocal('Html');
                    break;
                case 'odt':
                    formatSaveLocal('Odt');
                    break;
                case 'md':
                    formatSaveLocal('Md');
                    break;
                case 'rtf':
                    formatSaveLocal('Rtf');
                    break;
                case 'wordml':
                    formatSaveLocal('Xml');
                    break;
            }
        }
    };
    var formatSaveLocal = function (type) {
        (0, ej2_popups_1.createSpinner)({
            target: document.getElementById('container')
        });
        (0, ej2_popups_1.showSpinner)(document.getElementById('container'));
        var format = type;
        var url = docxEditorRef.current.documentEditor.serviceUrl + 'Export';
        var http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';
        var sfdt = {
            Content: docxEditorRef.current.documentEditor.serialize(),
            Filename: docxEditorRef.current.documentEditor.documentName,
            Format: '.' + format,
        };
        http.onload = function () {
            if (http.status === 200) {
                var responseData = http.response;
                var blobUrl = URL.createObjectURL(responseData);
                var downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = docxEditorRef.current.documentEditor.documentName + '.' + format.toLowerCase();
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
    (0, react_1.useEffect)(function () {
        var timer = setTimeout(function () {
            createBookmarks();
        }, 500);
        return function () { return clearTimeout(timer); };
    }, []);
    var getPreview = function (text) {
        return text.split(" ").slice(0, 8).join(" ") + "...";
    };
    var createBookmarks = function () {
        var _a;
        var editor = (_a = docxEditorRef.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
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
                    preview: getPreview(item.text),
                    color: item.color
                });
            }
            results.clear();
        });
        editor.selection.moveToDocumentStart();
        setFindings(data);
        editor.isReadOnly = true;
        // Auto-navigate to the first highlighted finding on initial load.
        if (data.length > 0) {
            editor.selection.selectBookmark(data[0].bookmark);
            setActiveIndex(0);
        }
    };
    var navigateToBookmark = function (bookmark, index) {
        var _a;
        var editor = (_a = docxEditorRef.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
        if (!editor) {
            return;
        }
        editor.selection.selectBookmark(bookmark);
        setActiveIndex(index);
    };
    var nextHighlight = function () {
        if (findings.length === 0) {
            return;
        }
        var nextIndex = (activeIndex + 1) % findings.length;
        navigateToBookmark(findings[nextIndex].bookmark, nextIndex);
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: "row" },
            React.createElement("div", { className: "col-lg-9 control-section", id: "target" },
                React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: docxEditorRef, height: "100%", toolbarMode: "Ribbon", serviceUrl: hostUrl, enableToolbar: true, showPropertiesPane: false, toolbarItems: [
                            'Undo', 'Redo', 'Separator',
                            'Image', 'Table', 'Hyperlink', 'Bookmark', 'TableOfContents', 'Separator',
                            'Header', 'Footer', 'PageSetup', 'PageNumber', 'Break', 'Separator',
                            'Find', 'Separator',
                            'Comments', 'TrackChanges', 'Separator',
                            'LocalClipboard', 'Separator',
                            'FormFields', 'UpdateFields'
                        ], created: onCreate, fileMenuItems: [{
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
                            }, 'Print'], fileMenuItemClick: fileMenuItemClick }))),
            React.createElement("div", { className: "col-lg-3" },
                React.createElement("div", { className: "property-panel-header" },
                    React.createElement("b", null, "Findings in document")),
                React.createElement("div", { className: "findings-panel" },
                    React.createElement("div", { className: "hits-count" },
                        React.createElement("b", null,
                            findings.length,
                            " hits")),
                    React.createElement("div", { className: "divider" }),
                    findings.map(function (item, index) { return (React.createElement("div", { key: item.bookmark, className: "finding-card ".concat(activeIndex === index
                            ? "active"
                            : ""), onClick: function () {
                            return navigateToBookmark(item.bookmark, index);
                        } },
                        React.createElement("span", { style: { backgroundColor: item.color }, "aria-hidden": "true", className: "finding-indicator" }),
                        React.createElement("div", { className: "result-page" },
                            "Page ",
                            item.pageNumber),
                        React.createElement("div", { className: "result-highlight" }, item.preview))); }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { className: "action-button", onClick: nextHighlight }, "Next Highlight"))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example demonstrates how to highlight content in a DOCX Editor and navigate between highlighted occurrences through an interactive content navigation experience.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This example showcases content navigation capabilities in the Document Editor, including:"),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Find and highlight content in the document."),
                    React.createElement("li", null, "Create bookmarks and navigate between findings."),
                    React.createElement("li", null, "View findings with page numbers and content previews in a dedicated pane.")),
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
            React.createElement("style", null, "\n            .property-panel-header{\n                padding-left: 18px;\n                padding-bottom: 0px;\n                border-left: 1px solid #e5e7eb;\n            }\n\n            .findings-panel {\n                box-sizing: border-box;\n                display: flex;\n                flex: 0 0 300px;\n                flex-direction: column;\n                width: 100%;\n                height: calc(100vh - 150px);\n                padding: 0px 18px;\n                overflow-y: auto;\n                border-left: 1px solid #e5e7eb;\n            }\n\n            .findings-panel h3 {\n                margin: 0;\n                color: inherit;\n                font-size: 18px;\n                font-weight: 600;\n            }\n\n            .hits-count {\n                margin-top: 12px;\n                margin-bottom: 20px;\n                font-size: 14px;\n            }\n\n            .divider {\n                flex: 0 0 auto;\n                height: 1px;\n                margin-bottom: 12px;\n                background: #e5e7eb;\n            }\n\n            .empty-findings {\n                padding: 20px 0;\n                font-size: 14px;\n            }\n\n            .finding-card {\n                position: relative;\n                margin-bottom: 18px;\n                padding: 14px 12px 18px 18px;\n                border-bottom: 1px solid #e5e7eb;\n                cursor: pointer;\n                transition:\n                    background-color 0.2s ease,\n                    border-radius 0.2s ease;\n            }\n\n            .finding-card:last-of-type {\n                border-bottom: none;\n            }\n\n            .finding-card:hover {\n                border-radius: 8px;\n            }\n\n            .finding-card:focus-visible {\n                border-radius: 8px;\n                outline: none;\n                box-shadow: 0 0 0 2px #2563eb;\n            }\n\n            .finding-card.active {\n                background: rgba(99, 102, 241, 0.15);\n                border-radius: 8px;\n            }\n\n            .finding-indicator {\n                position: absolute;\n                top: 14px;\n                left: 0;\n                width: 4px;\n                height: 48px;\n                border-radius: 4px;\n            }\n\n            .result-page {\n                margin-bottom: 6px;\n                font-size: 18px;\n                font-weight: 700;\n            }\n\n            .result-highlight {\n                font-size: 14px;\n                line-height: 20px;\n                letter-spacing: 0.3px;\n\n                display: -webkit-box;\n                line-clamp: 2;\n                -webkit-line-clamp: 2;\n                -webkit-box-orient: vertical;\n                overflow: hidden;\n            }\n\n            .action-button {\n                width: 100%;\n                min-height: 52px;\n                margin-top: auto;\n                font-size: 16px;\n                background: #ffffff;\n                border: 1px solid #d1d5db;\n                border-radius: 10px;\n                cursor: pointer;\n                transition:\n                    background-color 0.2s ease,\n                    border-color 0.2s ease;\n            }\n\n            .action-button:hover:not(:disabled) {\n                border-color: #9ca3af;\n            }\n\n            .action-button:disabled {\n                cursor: not-allowed;\n                opacity: 0.7;\n            }\n\n            .findings-panel::-webkit-scrollbar {\n                width: 6px;\n            }\n\n            .findings-panel::-webkit-scrollbar-thumb {\n                border-radius: 10px;\n            }\n\n            @@media screen and (max-width: 992px) {\n                .content-navigation-layout {\n                    display: block;\n                }\n\n                .findings-panel {\n                    width: 100%;\n                    height: calc(100vh - 150px);\n                    min-height: 300px;\n                    border-top: 1px solid #e5e7eb;\n                    border-left: none;\n                }\n\n                .action-button {\n                    margin-top: 14px;\n                }\n            }\n\n            /* Buttons */\n\n            .action-button {\n              height: 52px;\n              background: transparent;\n              border: 1px solid rgba(128, 128, 128, 0.5);\n              border-radius: 10px;\n              margin-top: 14px;\n              font-size: 16px;\n              cursor: pointer;\n              transition: all .2s ease;\n            }\n\n            .action-button:hover {\n              border-color: rgba(128, 128, 128, 0.8);\n            }\n\n            .action-button:last-child {\n              margin-top: 10px;\n            }\n\n            /* Optional scrollbar */\n\n            .findings-panel::-webkit-scrollbar {\n              width: 6px;\n            }\n\n            .findings-panel::-webkit-scrollbar-thumb {\n              border-radius: 10px;\n            }\n\n            .highlight-link-dialog {\n                padding: 10px;\n            }\n\n            .dialog-field {\n                margin-bottom: 16px;\n            }\n\n            .dialog-label {\n                display: block;\n                margin-bottom: 6px;\n                font-weight: 500;\n            }\n\n            .dialog-input,\n            .dialog-select {\n                width: 100%;\n                padding: 8px;\n                border: 1px solid #dcdcdc;\n                border-radius: 4px;\n                box-sizing: border-box;\n            }\n\n            .highlight-link-dialog-wrapper .e-dlg-header {\n                font-weight: 600;\n            }\n\n            .highlight-link-dialog-wrapper .e-dlg-content {\n                padding: 20px;\n            }\n          "))));
};
exports.default = ContentNavigationFunctional;
