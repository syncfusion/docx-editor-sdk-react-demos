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
exports.PrintView = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var document_loader_1 = require("./document-loader");
var title_bar_1 = require("./title-bar");
var status_bar_1 = require("./status-bar");
var data_1 = require("./data");
require("./print.component.css");
ej2_react_documenteditor_1.DocumentEditorComponent.Inject(ej2_react_documenteditor_1.Print);
// tslint:disable:max-line-length
var PrintView = /** @class */ (function (_super) {
    __extends(PrintView, _super);
    function PrintView() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.onPixelRatioChange = function (args) {
            _this.documenteditor.documentEditorSettings.printDevicePixelRatio = args.value;
        };
        _this.onFileChange = function (args) {
            if (args.target.files[0]) {
                var path = args.target.files[0];
                if (path.name.substr(path.name.lastIndexOf('.')) === '.sfdt') {
                    var fileReader = new FileReader();
                    fileReader.onload = function (e) {
                        var contents = e.target.result;
                        _this.documenteditor.open(contents);
                    };
                    fileReader.readAsText(path);
                    _this.documenteditor.documentName = path.name.substr(0, path.name.lastIndexOf('.'));
                }
                else {
                    _this.documentLoader.loadFile(path);
                }
            }
            event.preventDefault();
        };
        _this.onLoadDefault = function () {
            var waitingPopUp = document.getElementById('waiting-popup');
            var overlay = document.getElementById('popup-overlay');
            _this.documentLoader.loadDefault(data_1.weblayout);
            _this.documenteditor.documentName = 'Print';
            waitingPopUp.style.display = 'none';
            overlay.style.display = 'none';
        };
        _this.updateContainerSize = function () {
            var titleBarDiv = document.getElementById('documenteditor_titlebar');
            var statusBarDiv = document.getElementById('documenteditor_statusbar');
            if (_this.containerPanel && titleBarDiv && statusBarDiv) {
                var height = (window.innerHeight -
                    (titleBarDiv.offsetHeight + statusBarDiv.offsetHeight)) + 'px';
                _this.containerPanel.style.height = height;
                _this.documenteditor.height = height;
            }
        };
        _this.applyPageCountAndDocumentTitle = function () {
            //Sets Document name.
            _this.titleBar.updateDocumentTitle();
            _this.statusBar.updatePageCount();
        };
        _this.onViewChange = function (args) {
            _this.statusBar.updatePageNumberOnViewChange(args);
        };
        return _this;
    }
    PrintView.prototype.rendereComplete = function () {
        var _this = this;
        this.containerPanel = document.getElementById('documenteditor_container_panel');
        this.documenteditor.pageOutline = '#E0E0E0';
        this.documenteditor.resize();
        this.documenteditor.documentEditorSettings.printDevicePixelRatio = 2;
        this.documentLoader = new document_loader_1.DocumentLoader(this.documenteditor);
        this.onLoadDefault();
        this.documenteditor.viewChange = function (e) {
            _this.onViewChange(e);
        };
        this.documenteditor.documentChange = function () {
            _this.applyPageCountAndDocumentTitle();
        };
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.documenteditor, false);
        this.statusBar = new status_bar_1.StatusBar(document.getElementById('documenteditor_statusbar'), this.documenteditor);
        this.applyPageCountAndDocumentTitle();
        document.getElementById('uploadfileButton').addEventListener('change', this.onFileChange);
        document.getElementById('uploadfileButton').setAttribute('accept', '.doc,.docx,.rtf,.txt,.sfdt');
        this.documenteditor.zoomFactorChange = function () {
            _this.statusBar.updateZoomContent();
        };
    };
    PrintView.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: "col-lg-8 control-section" },
                React.createElement("input", { type: "file", id: "uploadfileButton", "aria-label": "Select a document to open", style: { position: 'fixed', left: '-100em' } }),
                React.createElement("div", { id: "panel" },
                    React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
                    React.createElement("div", { id: "documenteditor_container_panel", style: { position: 'relative', "display": "block", "height": "calc(100vh - 230px)" } },
                        React.createElement(ej2_react_documenteditor_1.DocumentEditorComponent, { id: "container", ref: function (scope) { _this.documenteditor = scope; }, height: '100%', enablePrint: true })),
                    React.createElement("div", { id: "documenteditor_statusbar" }),
                    React.createElement("div", { className: "overlay", id: "popup-overlay", style: { display: 'block' } }),
                    React.createElement("div", { id: "waiting-popup" },
                        React.createElement("svg", { className: "circular", height: "40", width: "40" },
                            React.createElement("circle", { className: "circle-path", cx: "25", cy: "25", r: "20", fill: "none", strokeWidth: "6", strokeMiterlimit: "10" }))))),
            React.createElement("div", { className: "col-lg-4 property-section" },
                React.createElement("div", { style: { 'paddingTop': '20px' } },
                    React.createElement("b", null, "Document Editor settings")),
                React.createElement("table", { style: { 'marginTop': '10px', 'marginBottom': '30px' } },
                    React.createElement("tbody", null,
                        React.createElement("tr", null,
                            React.createElement("td", { style: { 'width': '50%' } },
                                React.createElement("span", { style: { 'paddingRight': '10px' } }, "Device pixel ratio:")),
                            React.createElement("td", { style: { 'width': '50%' } },
                                React.createElement(ej2_react_popups_1.TooltipComponent, { target: '#printNumeric', content: 'Specifies the device pixel ratio for the image generated while printing the document.' },
                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { id: 'printNumeric', width: '120px', value: 2, min: 1, max: 10, step: 0.5, format: 'n', decimals: 1, change: this.onPixelRatioChange.bind(this) }))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to view and print Word documents online using document editor.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "In this example, document editor is defined as lightweight by injecting only the modules that are necessary for opening and printing Word documents."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Open Word documents with document elements like text, images, hyperlinks, tables, bookmarks, page numbers, tables of contents, headers, and footers."),
                    React.createElement("li", null, "Scroll or navigate to specific pages."),
                    React.createElement("li", null, "Print Word documents in required quality by using your own device pixel ratio.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/print", rel: "noopener noreferrer" }, "Print in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page."))));
    };
    return PrintView;
}(sample_base_1.SampleBase));
exports.PrintView = PrintView;
