"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TitleBar = void 0;
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_buttons_1 = require("@syncfusion/ej2-buttons");
var ej2_splitbuttons_1 = require("@syncfusion/ej2-splitbuttons");
/**
 * Represents document editor title bar.
 */
var TitleBar = /** @class */ (function () {
    function TitleBar(element, docEditor, isShareNeeded, isRtl, dialogComponent) {
        var _this = this;
        this.initializeTitleBar = function (isShareNeeded) {
            var downloadText;
            var downloadToolTip;
            var printText;
            var closeToolTip = '';
            var printToolTip;
            var openText;
            var documentTileText;
            if (!_this.isRtl) {
                downloadText = 'Download';
                downloadToolTip = 'Download this document.';
                printText = 'Print';
                printToolTip = 'Print this document (Ctrl+P).';
                closeToolTip = 'Close this document';
                openText = 'Open';
                documentTileText = 'Document Name. Click or tap to rename this document.';
            }
            else {
                downloadText = 'تحميل';
                downloadToolTip = 'تحميل هذا المستند';
                printText = 'طباعه';
                printToolTip = 'طباعه هذا المستند (Ctrl + P)';
                openText = 'فتح';
                documentTileText = 'اسم المستند. انقر أو اضغط لأعاده تسميه هذا المستند';
            }
            // tslint:disable-next-line:max-line-length
            _this.documentTitle = (0, ej2_base_1.createElement)('label', { id: 'documenteditor_title_name', styles: 'font-weight:400;text-overflow:ellipsis;white-space:pre;overflow:hidden;user-select:none;cursor:text' });
            var iconCss = 'e-de-padding-right';
            var btnFloatStyle = 'float:right;';
            var titleCss = '';
            if (_this.isRtl) {
                iconCss = 'e-de-padding-right-rtl';
                btnFloatStyle = 'float:left;';
                titleCss = 'float:right;';
            }
            // tslint:disable-next-line:max-line-length
            _this.documentTitleContentEditor = (0, ej2_base_1.createElement)('div', { id: 'documenteditor_title_contentEditor', className: 'single-line' });
            _this.documentTitleContentEditor.appendChild(_this.documentTitle);
            _this.tileBarDiv.appendChild(_this.documentTitleContentEditor);
            _this.documentTitleContentEditor.setAttribute('title', documentTileText);
            var btnStyles = 'float:right;background: transparent;box-shadow:none; font-family: inherit;border-color: transparent;'
                + 'border-radius: 2px;color:inherit;font-size:12px;text-transform:capitalize;height:28px;font-weight:400;margin-top: 2px;';
            // tslint:disable-next-line:max-line-length
            _this.close = _this.addButton('e-icons e-close e-de-padding-right', "", btnStyles, 'de-close', closeToolTip, false);
            _this.print = _this.addButton('e-de-icon-Print e-de-padding-right', printText, btnStyles, 'de-print', printToolTip, false);
            _this.open = _this.addButton('e-de-icon-Open e-de-padding-right', openText, btnStyles, 'de-open', openText, false);
            var items = [
                { text: 'Syncfusion Document Text (*.sfdt)', id: 'sfdt' },
                { text: 'Word Document (*.docx)', id: 'word' },
                { text: 'Word Template (*.dotx)', id: 'dotx' },
                { text: 'Plain Text (*.txt)', id: 'txt' },
            ];
            // tslint:disable-next-line:max-line-length
            _this.export = _this.addButton('e-de-icon-Download e-de-padding-right', downloadText, btnStyles, 'documenteditor-share', downloadToolTip, true, items);
            if (!isShareNeeded) {
                _this.export.element.style.display = 'none';
            }
            else {
                _this.open.element.style.display = 'none';
            }
            if (_this.dialogComponent == null)
                _this.close.element.style.display = 'none';
        };
        this.wireEvents = function () {
            var _a;
            _this.print.element.addEventListener('click', _this.onPrint);
            _this.close.element.addEventListener('click', _this.onClose);
            _this.open.element.addEventListener('click', function (e) {
                if (e.target.id === 'de-open') {
                    var fileUpload = document.getElementById('uploadfileButton');
                    fileUpload.value = '';
                    fileUpload.click();
                }
            });
            (_a = _this.documentTitleContentEditor) === null || _a === void 0 ? void 0 : _a.addEventListener('keydown', function (e) {
                if (e.keyCode === 13) {
                    e.preventDefault();
                    if (_this.documentTitleContentEditor) {
                        _this.documentTitleContentEditor.contentEditable = 'false';
                    }
                    if (_this.documentTitleContentEditor.textContent === '') {
                        _this.documentTitleContentEditor.textContent = 'Document1';
                    }
                }
            });
            _this.documentTitleContentEditor.addEventListener('blur', function () {
                if (_this.documentTitleContentEditor.textContent === '') {
                    _this.documentTitleContentEditor.textContent = 'Document1';
                }
                if (_this.documentTitleContentEditor) {
                    _this.documentTitleContentEditor.contentEditable = 'false';
                }
                if (_this.documentEditor && _this.documentTitle) {
                    _this.documentEditor.documentName = _this.documentTitle.textContent ? _this.documentTitle.textContent : 'Getting Started';
                }
            });
            _this.documentTitleContentEditor.addEventListener('click', function () {
                _this.updateDocumentEditorTitle();
            });
        };
        this.updateDocumentEditorTitle = function () {
            var _a;
            if (_this.documentTitleContentEditor) {
                _this.documentTitleContentEditor.contentEditable = 'true';
            }
            _this.documentTitleContentEditor.focus();
            if (_this.documentTitleContentEditor) {
                (_a = window.getSelection()) === null || _a === void 0 ? void 0 : _a.selectAllChildren(_this.documentTitleContentEditor);
            }
        };
        // Updates document title.
        this.updateDocumentTitle = function () {
            if (_this.documentEditor.documentName === '') {
                _this.documentEditor.documentName = 'Untitled';
            }
            if (_this.documentTitle) {
                _this.documentTitle.textContent = _this.documentEditor.documentName;
            }
        };
        this.onPrint = function () {
            _this.documentEditor.print();
        };
        this.onClose = function () {
            var _a;
            (_a = _this.dialogComponent) === null || _a === void 0 ? void 0 : _a.hide();
        };
        this.onExportClick = function (args) {
            var value = args.item.id ? args.item.id : 'word';
            switch (value) {
                case 'word':
                    _this.save('Docx');
                    break;
                case 'sfdt':
                    _this.save('Sfdt');
                    break;
                case 'txt':
                    _this.save('Txt');
                    break;
                case 'dotx':
                    _this.save('Dotx');
                    break;
            }
        };
        this.save = function (format) {
            // tslint:disable-next-line:max-line-length
            _this.documentEditor.save(_this.documentEditor.documentName === '' ? 'sample' : _this.documentEditor.documentName, format);
        };
        this.showButtons = function (show) {
            var displayStyle = show ? 'block' : 'none';
            if (_this.print) {
                _this.print.element.style.display = displayStyle;
            }
            if (_this.export) {
                _this.export.element.style.display = displayStyle;
            }
        };
        //initializes title bar elements.
        this.tileBarDiv = element;
        this.documentEditor = docEditor;
        this.isRtl = isRtl ? isRtl : false;
        this.dialogComponent = dialogComponent ? dialogComponent : null;
        this.initializeTitleBar(isShareNeeded);
        this.wireEvents();
    }
    TitleBar.prototype.setTooltipForPopup = function () {
        var popup = document.getElementById('documenteditor-share-popup');
        if (popup) {
            var items = popup.querySelectorAll('li');
            if (items.length >= 4) {
                items[0].setAttribute('title', 'Download a copy of this document to your computer as an SFDT file.');
                items[1].setAttribute('title', 'Download a copy of this document to your computer as a DOCX file.');
                items[2].setAttribute('title', 'Download a copy of this document to your computer as a DOTX file.');
                items[3].setAttribute('title', 'Download a copy of this document to your computer as a TXT file.');
            }
        }
    };
    // tslint:disable-next-line:max-line-length
    TitleBar.prototype.addButton = function (iconClass, btnText, styles, id, tooltipText, isDropDown, items) {
        var _this = this;
        var button = (0, ej2_base_1.createElement)('button', { id: id, styles: styles });
        this.tileBarDiv.appendChild(button);
        button.setAttribute('title', tooltipText);
        if (isDropDown) {
            // tslint:disable-next-line:max-line-length
            var dropButton = new ej2_splitbuttons_1.DropDownButton({ select: this.onExportClick, items: items, iconCss: iconClass, cssClass: 'e-caret-hide', content: btnText, open: function () { _this.setTooltipForPopup(); } }, button);
            return dropButton;
        }
        else {
            var ejButton = new ej2_buttons_1.Button({ iconCss: iconClass, content: btnText }, button);
            return ejButton;
        }
    };
    return TitleBar;
}());
exports.TitleBar = TitleBar;
