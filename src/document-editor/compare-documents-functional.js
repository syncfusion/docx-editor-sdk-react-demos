"use strict";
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
var react_1 = require("react");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
require("./default.component.css");
var sample_base_1 = require("../common/sample-base");
var data_1 = require("./data");
var CompareDocumentsFunctional = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var editorRef1 = (0, react_1.useRef)(null);
    var editorRef2 = (0, react_1.useRef)(null);
    var _a = (0, react_1.useState)(null), originalFile = _a[0], setOriginalFile = _a[1];
    var _b = (0, react_1.useState)(null), revisedFile = _b[0], setRevisedFile = _b[1];
    var _c = (0, react_1.useState)(true), showResult = _c[0], setShowResult = _c[1];
    var _d = (0, react_1.useState)(false), compareClicked = _d[0], setCompareClicked = _d[1];
    var _e = (0, react_1.useState)(false), showRevisions = _e[0], setShowRevisions = _e[1];
    var serviceUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    var openFileInEditor = function (file, editorRef) { return __awaiter(void 0, void 0, void 0, function () {
        var reader, formData, response, sfdtString, sfdtObject, e_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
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
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 5, , 6]);
                    return [4 /*yield*/, fetch(serviceUrl + 'Import', {
                            method: 'POST',
                            body: formData
                        })];
                case 3:
                    response = _b.sent();
                    return [4 /*yield*/, response.text()];
                case 4:
                    sfdtString = _b.sent();
                    sfdtObject = null;
                    try {
                        sfdtObject = JSON.parse(sfdtString);
                    }
                    catch (e) {
                        alert("Failed to process the compared document due to no valid JSON. Please try again.");
                    }
                    if (sfdtObject && ((_a = editorRef.current) === null || _a === void 0 ? void 0 : _a.documentEditor)) {
                        editorRef.current.documentEditor.showRevisions = false;
                        editorRef.current.documentEditor.open(sfdtObject);
                    }
                    else {
                        alert("Unable to display the compared document. Please try again.");
                    }
                    return [3 /*break*/, 6];
                case 5:
                    e_1 = _b.sent();
                    alert('This Compare Documents demo supports only DOCX and SFDT file formats. Please select a valid DOCX or SFDT document and try again.');
                    return [3 /*break*/, 6];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    var onCompare = function () { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            setCompareClicked(false); // Reset to re-mount editors
            setShowRevisions(false);
            setTimeout(function () { return __awaiter(void 0, void 0, void 0, function () {
                var isOriginalSupported, isRevisedSupported;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!(originalFile != null && revisedFile != null)) return [3 /*break*/, 11];
                            isOriginalSupported = originalFile.name.endsWith('.sfdt') || originalFile.name.endsWith('.docx');
                            isRevisedSupported = revisedFile.name.endsWith('.sfdt') || revisedFile.name.endsWith('.docx');
                            if (!(isOriginalSupported && isRevisedSupported)) return [3 /*break*/, 10];
                            setCompareClicked(true);
                            showHideWaitingIndicator(true);
                            if (!showResult) return [3 /*break*/, 5];
                            if (!originalFile) return [3 /*break*/, 2];
                            return [4 /*yield*/, openFileInEditor(originalFile, editorRef1)];
                        case 1:
                            _a.sent();
                            _a.label = 2;
                        case 2:
                            if (!(originalFile && revisedFile)) return [3 /*break*/, 4];
                            return [4 /*yield*/, loadComparedDocumentAndOpen(editorRef2, originalFile, revisedFile)];
                        case 3:
                            _a.sent();
                            _a.label = 4;
                        case 4: return [3 /*break*/, 9];
                        case 5:
                            if (!originalFile) return [3 /*break*/, 7];
                            return [4 /*yield*/, openFileInEditor(originalFile, editorRef1)];
                        case 6:
                            _a.sent();
                            _a.label = 7;
                        case 7:
                            if (!revisedFile) return [3 /*break*/, 9];
                            return [4 /*yield*/, openFileInEditor(revisedFile, editorRef2)];
                        case 8:
                            _a.sent();
                            _a.label = 9;
                        case 9:
                            showHideWaitingIndicator(false);
                            return [3 /*break*/, 11];
                        case 10:
                            alert('This Compare Documents demo supports only DOCX and SFDT file formats. Please select a valid DOCX or SFDT document and try again.');
                            _a.label = 11;
                        case 11: return [2 /*return*/];
                    }
                });
            }); }, 0);
            return [2 /*return*/];
        });
    }); };
    // open the compared document in the editor (right editor)
    function loadComparedDocumentAndOpen(editorRef2, originalFile, revisedFile) {
        var _a;
        return __awaiter(this, void 0, void 0, function () {
            var formData, response, sfdtString, sfdtObject;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        formData = new FormData();
                        formData.append("originalFile", originalFile);
                        formData.append("revisedFile", revisedFile);
                        formData.append("author", "Author");
                        formData.append("dateTime", new Date().toISOString());
                        return [4 /*yield*/, fetch(serviceUrl + 'CompareDocuments', {
                                method: 'POST',
                                body: formData
                            })];
                    case 1:
                        response = _b.sent();
                        if (!response.ok) {
                            alert("Failed to compare the selected documents. Please try again.");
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
                            alert("The comparison could not be completed due to no valid JSON. Please try again.");
                            return [2 /*return*/];
                        }
                        if (sfdtObject && ((_a = editorRef2.current) === null || _a === void 0 ? void 0 : _a.documentEditor)) {
                            editorRef2.current.documentEditor.showRevisions = false;
                            editorRef2.current.documentEditor.open(sfdtObject);
                        }
                        else {
                            alert("Unable to display the comparison result. Please try again.");
                        }
                        return [2 /*return*/];
                }
            });
        });
    }
    var showHideWaitingIndicator = function (show) {
        var waitingPopUp = document.getElementById("waiting-popup");
        var inActiveDiv = document.getElementById("popup-overlay");
        if (waitingPopUp && inActiveDiv) {
            inActiveDiv.style.display = show ? "block" : "none";
            waitingPopUp.style.display = show ? "block" : "none";
        }
    };
    // Download the revised/result file (right editor)
    var onDownload = function () {
        var _a;
        if ((_a = editorRef2.current) === null || _a === void 0 ? void 0 : _a.documentEditor) {
            editorRef2.current.documentEditor.save('Result', 'Docx');
        }
    };
    (0, react_1.useEffect)(function () {
        var _a, _b;
        var editor1 = (_a = editorRef1.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
        var editor2 = (_b = editorRef2.current) === null || _b === void 0 ? void 0 : _b.documentEditor;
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
    }, []);
    var toggleRevisionPane = function () {
        var _a;
        setShowRevisions(!showRevisions);
        var editor2 = (_a = editorRef2.current) === null || _a === void 0 ? void 0 : _a.documentEditor;
        if (editor2) {
            editor2.showRevisions = !showRevisions;
        }
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: "control-section", style: { width: '100%' } },
            React.createElement("div", { style: {
                    width: '760px',
                    margin: '10px auto'
                } },
                React.createElement("div", { style: { display: 'flex', gap: '6px' } },
                    React.createElement("div", { style: {
                            width: '360px',
                            borderRadius: 6,
                            padding: 14,
                            border: '1px dashed #ccc'
                        } },
                        React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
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
                                            setOriginalFile(file);
                                            setCompareClicked(false);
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
                            originalFile && (React.createElement("span", { className: "e-icons e-trash", onClick: function () { return setOriginalFile(null); }, style: {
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
                                            setRevisedFile(file);
                                            setCompareClicked(false);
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
                            revisedFile && (React.createElement("span", { className: "e-icons e-trash", onClick: function () { return setRevisedFile(null); }, style: {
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
                            React.createElement("input", { id: "showResultCheckbox", type: "checkbox", checked: showResult, onChange: function (e) { return setShowResult(e.target.checked); }, style: { marginRight: 6 } }),
                            React.createElement("span", null, "Show comparison results with tracked changes"))),
                    React.createElement("div", { style: { display: 'flex', gap: 10, marginRight: 32 } },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-primary", disabled: !originalFile || !revisedFile, onClick: onCompare }, "Compare"),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-outline e-flat e-primary", disabled: !compareClicked, onClick: onDownload, iconCss: "e-icons e-download" }, "Download Result Document")))),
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
                    React.createElement("div", { style: { flex: 1, display: "block", height: "calc(100vh - 330px)" } },
                        React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "editor1", ref: editorRef1, serviceUrl: serviceUrl, height: "100%", width: "100%", enableToolbar: false, showPropertiesPane: false }))),
                React.createElement("div", { style: {
                        width: '50%',
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid #ddd',
                        overflow: 'hidden'
                    } },
                    React.createElement("div", { className: "e-de-ctn-title", style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
                        React.createElement("div", { style: { float: 'left', padding: '8px', fontWeight: 600, flex: 1 } }, showResult
                            ? 'Result Document (with tracked changes)'
                            : 'Revised Document'),
                        showResult &&
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { style: { float: 'right', fontWeight: 400,
                                    background: 'transparent', boxShadow: 'none',
                                    borderColor: 'transparent', borderRadius: '0px',
                                    color: 'inherit', fontSize: '12px' }, className: 'e-de-ctn-title', title: "Show/Hide Revisions Pane", onClick: toggleRevisionPane },
                                React.createElement("span", { className: 'e-icons e-eye' }),
                                showRevisions ? ' Hide Review Pane' : ' Show Review Pane')),
                    React.createElement("div", { style: { flex: 1, display: "block", height: "calc(100vh - 330px)" } },
                        React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "editor2", ref: editorRef2, serviceUrl: serviceUrl, height: "100%", width: "100%", enableToolbar: false, showPropertiesPane: false })))),
            React.createElement("div", { className: "overlay", id: "popup-overlay" }),
            React.createElement("div", { id: "waiting-popup" },
                React.createElement("svg", { className: "circular", height: "40", width: "40" },
                    React.createElement("circle", { className: "circle-path", cx: "25", cy: "25", r: "20", fill: "none", strokeWidth: "6", strokeMiterlimit: "10" }))),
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
                    " page.")))));
};
exports.default = CompareDocumentsFunctional;
