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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
require("./default.component.css");
var data_1 = require("./data");
var CompareDocuments = /** @class */ (function (_super) {
    __extends(CompareDocuments, _super);
    function CompareDocuments(props) {
        var _this = _super.call(this, props) || this;
        _this.editorRef1 = React.createRef();
        _this.editorRef2 = React.createRef();
        //Utilise the correct Service URL where the Import and CompareDocument Web APIs are hosted.
        //If you choose to use localhost, please update the URL below to 'http://localhost:62870/api/DocumentEditor/';
        _this.serviceUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        _this.openFileInEditor = function (file, editorRef) { return __awaiter(_this, void 0, void 0, function () {
            var reader, formData, response, sfdtString, sfdtObject, _a;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!file.name.endsWith('.sfdt')) return [3 /*break*/, 1];
                        reader = new FileReader();
                        reader.onload = function (e) {
                            var _a, _b;
                            var docData = (_a = e.target) === null || _a === void 0 ? void 0 : _a.result;
                            if (docData && ((_b = editorRef.current) === null || _b === void 0 ? void 0 : _b.documentEditor)) {
                                editorRef.current.documentEditor.showRevisions = false;
                                editorRef.current.documentEditor.open(docData);
                            }
                        };
                        reader.readAsText(file);
                        return [3 /*break*/, 6];
                    case 1:
                        formData = new FormData();
                        formData.append('file', file);
                        _c.label = 2;
                    case 2:
                        _c.trys.push([2, 5, , 6]);
                        return [4 /*yield*/, fetch(this.serviceUrl + 'Import', {
                                method: 'POST',
                                body: formData
                            })];
                    case 3:
                        response = _c.sent();
                        return [4 /*yield*/, response.text()];
                    case 4:
                        sfdtString = _c.sent();
                        sfdtObject = null;
                        try {
                            sfdtObject = JSON.parse(sfdtString);
                        }
                        catch (_d) {
                            alert("Failed to process the compared document due to no valid JSON. Please try again.");
                        }
                        if (sfdtObject && ((_b = editorRef.current) === null || _b === void 0 ? void 0 : _b.documentEditor)) {
                            editorRef.current.documentEditor.showRevisions = false;
                            editorRef.current.documentEditor.open(sfdtObject);
                        }
                        else {
                            alert("Unable to display the compared document. Please try again.");
                        }
                        return [3 /*break*/, 6];
                    case 5:
                        _a = _c.sent();
                        alert('This Compare Documents demo supports only DOCX and SFDT file formats. Please select a valid DOCX or SFDT document and try again.');
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        }); };
        _this.onCompare = function () { return __awaiter(_this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                this.setState({
                    compareClicked: false,
                    showRevisions: false
                });
                setTimeout(function () { return __awaiter(_this, void 0, void 0, function () {
                    var _a, showResult, originalFile, revisedFile, isOriginalSupported, isRevisedSupported;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                this.setState({
                                    compareClicked: true
                                });
                                _a = this.state, showResult = _a.showResult, originalFile = _a.originalFile, revisedFile = _a.revisedFile;
                                if (!(originalFile != null && revisedFile != null)) return [3 /*break*/, 10];
                                isOriginalSupported = originalFile.name.endsWith('.sfdt') ||
                                    originalFile.name.endsWith('.docx');
                                isRevisedSupported = revisedFile.name.endsWith('.sfdt') ||
                                    revisedFile.name.endsWith('.docx');
                                if (!(isOriginalSupported && isRevisedSupported)) return [3 /*break*/, 10];
                                this.showHideWaitingIndicator(true);
                                if (!showResult) return [3 /*break*/, 5];
                                if (!originalFile) return [3 /*break*/, 2];
                                return [4 /*yield*/, this.openFileInEditor(originalFile, this.editorRef1)];
                            case 1:
                                _b.sent();
                                _b.label = 2;
                            case 2:
                                if (!(originalFile && revisedFile)) return [3 /*break*/, 4];
                                return [4 /*yield*/, this.loadComparedDocumentAndOpen(this.editorRef2, originalFile, revisedFile)];
                            case 3:
                                _b.sent();
                                _b.label = 4;
                            case 4: return [3 /*break*/, 9];
                            case 5:
                                if (!originalFile) return [3 /*break*/, 7];
                                return [4 /*yield*/, this.openFileInEditor(originalFile, this.editorRef1)];
                            case 6:
                                _b.sent();
                                _b.label = 7;
                            case 7:
                                if (!revisedFile) return [3 /*break*/, 9];
                                return [4 /*yield*/, this.openFileInEditor(revisedFile, this.editorRef2)];
                            case 8:
                                _b.sent();
                                _b.label = 9;
                            case 9:
                                this.showHideWaitingIndicator(false);
                                _b.label = 10;
                            case 10: return [2 /*return*/];
                        }
                    });
                }); }, 0);
                return [2 /*return*/];
            });
        }); };
        // open the compared document in the editor (right editor)
        _this.loadComparedDocumentAndOpen = function (editorRef2, originalFile, revisedFile) { return __awaiter(_this, void 0, void 0, function () {
            var formData, response, sfdtString, sfdtObject;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        formData = new FormData();
                        formData.append("originalFile", originalFile);
                        formData.append("revisedFile", revisedFile);
                        formData.append("author", "Author");
                        formData.append("dateTime", new Date().toISOString());
                        return [4 /*yield*/, fetch(this.serviceUrl + 'CompareDocuments', {
                                method: 'POST',
                                body: formData
                            })];
                    case 1:
                        response = _b.sent();
                        if (!response.ok) {
                            alert('Failed to fetch compared document.');
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, response.text()];
                    case 2:
                        sfdtString = _b.sent();
                        sfdtObject = null;
                        try {
                            sfdtObject = JSON.parse(sfdtString);
                        }
                        catch (_c) {
                            alert("Failed to process the compared document due to no valid JSON. Please try again.");
                            return [2 /*return*/];
                        }
                        if (sfdtObject && ((_a = editorRef2.current) === null || _a === void 0 ? void 0 : _a.documentEditor)) {
                            editorRef2.current.documentEditor.showRevisions = false;
                            editorRef2.current.documentEditor.open(sfdtObject);
                        }
                        else {
                            alert("Unable to display the compared document. Please try again.");
                        }
                        return [2 /*return*/];
                }
            });
        }); };
        // Download the revised/result file (right editor)
        _this.onDownload = function () {
            var _a;
            if ((_a = _this.editorRef2.current) === null || _a === void 0 ? void 0 : _a.documentEditor) {
                _this.editorRef2.current.documentEditor.save('Result', 'Docx');
            }
        };
        _this.showHideWaitingIndicator = function (show) {
            var waitingPopUp = document.getElementById("waiting-popup");
            var inActiveDiv = document.getElementById("popup-overlay");
            if (waitingPopUp && inActiveDiv) {
                inActiveDiv.style.display = show ? "block" : "none";
                waitingPopUp.style.display = show ? "block" : "none";
            }
        };
        _this.toggleRevisionPane = function () {
            var _a;
            _this.setState({
                showRevisions: !_this.state.showRevisions
            });
            var editor2 = (_a = _this.editorRef2.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
            if (editor2) {
                editor2.showRevisions = !_this.state.showRevisions;
            }
        };
        _this.state = {
            originalFile: null,
            revisedFile: null,
            showResult: true,
            compareClicked: false,
            showRevisions: false
        };
        return _this;
    }
    CompareDocuments.prototype.componentDidMount = function () {
        this.initializeEditors();
    };
    CompareDocuments.prototype.initializeEditors = function () {
        var _a, _b;
        var editor1 = (_a = this.editorRef1.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
        var editor2 = (_b = this.editorRef2.current) === null || _b === void 0 ? void 0 : _b.documentEditor;
        if (editor1 && editor2) {
            editor1.open(JSON.stringify(data_1.originalDocument));
            editor2.showRevisions = false;
            editor2.open(JSON.stringify(data_1.revisedDocument));
            editor1.viewChange = function () {
                var pos = editor1.selection.getScrollPosition();
                editor2.selection.setScrollPosition(pos);
            };
            editor2.viewChange = function () {
                var pos = editor2.selection.getScrollPosition();
                editor1.selection.setScrollPosition(pos);
            };
        }
    };
    CompareDocuments.prototype.render = function () {
        var _this = this;
        var _a = this.state, originalFile = _a.originalFile, revisedFile = _a.revisedFile, showResult = _a.showResult, compareClicked = _a.compareClicked, showRevisions = _a.showRevisions;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section", style: { width: '100%' } },
                React.createElement("div", { style: {
                        width: 760,
                        margin: '10px auto'
                    } },
                    React.createElement("div", { style: { display: 'flex', gap: 6 } },
                        React.createElement("div", { style: {
                                width: 360,
                                borderRadius: 6,
                                padding: 14,
                                border: '1px dashed #ccc'
                            } },
                            React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 10 } },
                                React.createElement("span", null, "Original document"),
                                React.createElement("label", { style: {
                                        padding: '4px 10px',
                                        border: '1px solid #ccc',
                                        borderRadius: 4,
                                        cursor: 'pointer'
                                    } },
                                    "Choose file",
                                    React.createElement("input", { type: "file", style: { display: 'none' }, accept: ".docx,.sfdt", onChange: function (e) {
                                            var _a;
                                            var file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
                                            if (file) {
                                                _this.setState({
                                                    originalFile: file,
                                                    compareClicked: false
                                                });
                                            }
                                        } }))),
                            React.createElement("div", { style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginTop: 6,
                                    fontSize: 12,
                                    color: '#666'
                                } },
                                React.createElement("span", null, originalFile
                                    ? "".concat(originalFile.name, " (").concat(Math.round(originalFile.size / 1024), " KB)")
                                    : 'Supported formats: SFDT, DOCX'),
                                originalFile && (React.createElement("span", { className: "e-icons e-trash", onClick: function () {
                                        return _this.setState({
                                            originalFile: null
                                        });
                                    }, style: {
                                        cursor: 'pointer'
                                    }, title: "Remove file" })))),
                        React.createElement("div", { style: {
                                width: 360,
                                borderRadius: 6,
                                padding: 14,
                                border: '1px dashed #ccc'
                            } },
                            React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 10 } },
                                React.createElement("span", null, "Revised document"),
                                React.createElement("label", { style: {
                                        padding: '4px 10px',
                                        border: '1px solid #ccc',
                                        borderRadius: 4,
                                        cursor: 'pointer'
                                    } },
                                    "Choose file",
                                    React.createElement("input", { type: "file", style: { display: 'none' }, accept: ".docx,.sfdt", onChange: function (e) {
                                            var _a;
                                            var file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
                                            if (file) {
                                                _this.setState({
                                                    revisedFile: file,
                                                    compareClicked: false
                                                });
                                            }
                                        } }))),
                            React.createElement("div", { style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginTop: 6,
                                    fontSize: 12,
                                    color: '#666'
                                } },
                                React.createElement("span", null, revisedFile
                                    ? "".concat(revisedFile.name, " (").concat(Math.round(revisedFile.size / 1024), " KB)")
                                    : 'Supported formats: SFDT, DOCX'),
                                revisedFile && (React.createElement("span", { className: "e-icons e-trash", onClick: function () {
                                        return _this.setState({
                                            revisedFile: null
                                        });
                                    }, style: {
                                        cursor: 'pointer'
                                    }, title: "Remove file" }))))),
                    React.createElement("div", { style: {
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: 12
                        } },
                        React.createElement("div", null,
                            React.createElement("label", { htmlFor: "showResultCheckbox", style: { display: 'flex', alignItems: 'center', cursor: 'pointer' } },
                                React.createElement("input", { id: "showResultCheckbox", type: "checkbox", checked: this.state.showResult, onChange: function (e) {
                                        return _this.setState({
                                            showResult: e.target.checked
                                        });
                                    }, style: { marginRight: 6 } }),
                                React.createElement("span", null, "Show comparison results with tracked changes"))),
                        React.createElement("div", { style: { display: 'flex', gap: 10, marginRight: 32 } },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-primary", disabled: !this.state.originalFile || !this.state.revisedFile, onClick: this.onCompare }, "Compare"),
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-outline e-flat e-primary", disabled: !this.state.compareClicked, onClick: this.onDownload, iconCss: "e-icons e-download" }, "Download Result Document")))),
                React.createElement("div", { style: {
                        display: 'flex',
                        gap: 6,
                        height: "calc(100vh - 330px)",
                        padding: '0px 10px'
                    } },
                    React.createElement("div", { style: {
                            width: '50%',
                            display: 'flex',
                            flexDirection: 'column',
                            border: '1px solid #ddd',
                            overflow: 'hidden'
                        } },
                        React.createElement("div", { className: "e-de-ctn-title", style: { padding: '8px', fontWeight: 600 } }, "Original Document"),
                        React.createElement("div", { style: { flex: 1, "display": "block", "height": "calc(100vh - 330px)" } },
                            React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "editor1", ref: this.editorRef1, serviceUrl: this.serviceUrl, height: "100%", width: "100%", enableToolbar: false, showPropertiesPane: false }))),
                    React.createElement("div", { style: {
                            width: '50%',
                            display: 'flex',
                            flexDirection: 'column',
                            border: '1px solid #ddd',
                            overflow: 'hidden'
                        } },
                        React.createElement("div", { className: "e-de-ctn-title", style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                            React.createElement("div", { style: { float: 'left', padding: '8px', fontWeight: 600, flex: 1 } }, this.state.showResult
                                ? 'Result Document (with tracked changes)'
                                : 'Revised Document'),
                            this.state.showResult &&
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { style: { float: 'right', fontWeight: 400,
                                        background: 'transparent', boxShadow: 'none',
                                        borderColor: 'transparent', borderRadius: '0px',
                                        color: 'inherit', fontSize: '12px' }, className: 'e-de-ctn-title', title: "Show/Hide Revisions Pane", onClick: this.toggleRevisionPane },
                                    React.createElement("span", { className: 'e-icons e-eye' }),
                                    this.state.showRevisions ? ' Hide Review Pane' : ' Show Review Pane')),
                        React.createElement("div", { style: { flex: 1, "display": "block", "height": "calc(100vh - 330px)" } },
                            React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "editor2", ref: this.editorRef2, serviceUrl: this.serviceUrl, height: "100%", width: "100%", enableToolbar: false, showPropertiesPane: false })))),
                React.createElement("div", { id: "action-description" },
                    React.createElement("p", null, "This example demonstrates Word document comparison in the Document Editor. Upload two documents and click \"Compare\" to view differences as tracked changes.")),
                React.createElement("div", { id: "description" },
                    React.createElement("p", null, "This example showcases Word document comparison capabilities in the Document Editor, including:"),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Key Features")),
                    React.createElement("ul", null,
                        React.createElement("li", null, "Upload and compare two versions of Word documents in DOCX or SFDT format."),
                        React.createElement("li", null, "Compare documents using the Syncfusion .NET Word Library (DocIO) on the server side."),
                        React.createElement("li", null, "View the comparison result in the Document Editor with differences highlighted as tracked changes."),
                        React.createElement("li", null, "Download the compared document with tracked changes preserved.")),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Documentation Links")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("p", { style: { "display": "block" } },
                                React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/getting-started", rel: "noopener noreferrer" }, "Getting Started"))),
                        React.createElement("li", null,
                            React.createElement("p", { style: { "display": "block" } },
                                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                    React.createElement("p", { style: { "display": "block" } },
                        "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                        " ",
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                        " page."))),
            React.createElement("div", { className: "overlay", id: "popup-overlay" }),
            React.createElement("div", { id: "waiting-popup" },
                React.createElement("svg", { className: "circular", height: "40", width: "40" },
                    React.createElement("circle", { className: "circle-path", cx: "25", cy: "25", r: "20", fill: "none", strokeWidth: "6", strokeMiterlimit: "10" })))));
    };
    return CompareDocuments;
}(React.Component));
exports.default = CompareDocuments;
