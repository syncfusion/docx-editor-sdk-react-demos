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
exports.SmartEditor = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var sample_base_2 = require("../common/sample-base");
var ej2_react_notifications_1 = require("@syncfusion/ej2-react-notifications");
/* custom code start*/
/* custom code end*/
var SmartEditor = /** @class */ (function (_super) {
    __extends(SmartEditor, _super);
    function SmartEditor() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SmartEditor.prototype.componentDidMount = function () {
        (0, sample_base_2.updateAISampleSection)();
    };
    SmartEditor.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("img", { src: 'src/document-editor/images/smart-editor.gif', width: '100%', alt: "Showcase smart editor Gif", height: '100%' })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the capabilities of the Smart Editor in enhancing document editing within the React DOCX Editor.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null, "This sample demonstrates the capabilities of the Smart Editor in enhancing document editing within the React DOCX Editor. Users can refine their content by:"),
                React.createElement("ul", null,
                    React.createElement("li", null, "Rewriting text for improved clarity and style."),
                    React.createElement("li", null, "Checking grammar to ensure correct language use."),
                    React.createElement("li", null, "Translating content into different languages seamlessly.")),
                React.createElement("p", null, "With the selection context feature, users can enhance their writing quality directly within the editor, making it easier to achieve polished and accurate documents."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Rewriting:"),
                    " The rewriting feature enables users to rephrase sentences or paragraphs, enhancing content clarity and adapting the tone to fit different contexts. This tool is designed to improve the overall readability and effectiveness of the document."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Grammar Check:"),
                    " The grammar check function scans the document for grammatical errors, providing suggestions for corrections related to subject-verb agreement, punctuation, and sentence structure. This ensures the document maintains high grammatical accuracy."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Translation:"),
                    " The translation feature allows users to convert the document content into multiple languages. This is particularly useful for creating multilingual documents or understanding content written in foreign languages."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/getting-started", rel: "noopener noreferrer" }, "Getting Started"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("p", null,
                    "To explore this and more Syncfusion React Smart AI integrations locally, check out our ",
                    React.createElement("a", { target: '_blank', href: 'https://github.com/syncfusion/smart-ai-samples/tree/master/react/', "aria-label": "Navigate to explore the syncfusion React AI Demos repository" }, "GitHub repository"),
                    "."),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page.")),
            React.createElement(AIToast, null)));
    };
    return SmartEditor;
}(sample_base_1.SampleBase));
exports.SmartEditor = SmartEditor;
function AIToast() {
    var toastInstance;
    function contentTemplate() {
        return (React.createElement("div", { style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: '12px 16px',
                color: '#333',
                fontSize: '14px',
                lineHeight: '1.5',
                width: '400px'
            } },
            React.createElement("div", { style: { flex: 1, paddingRight: '8px' } },
                React.createElement("div", { style: { fontWeight: '700', fontSize: '14px', marginBottom: '6px', letterSpacing: '0.5px' } }, "Explore AI Demos"),
                "You can now explore our ",
                React.createElement("strong", null, "Smart AI demos"),
                " with limited AI token usage. Additionally, you can try out our ",
                React.createElement("strong", null,
                    React.createElement("a", { href: "https://github.com/syncfusion/smart-ai-samples/tree/master/react", target: "_blank", style: { color: '#007bff', textDecoration: 'none' } }, "Syncfusion Smart AI Samples")),
                " locally by using your own API key"),
            React.createElement("button", { onClick: function () { return toastInstance.hide(); }, style: {
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    padding: '0',
                    marginTop: '2px',
                    color: '#666'
                }, "aria-label": "Close" }, "\u2715")));
    }
    function toastCreated() {
        toastInstance.show();
    }
    return (React.createElement(ej2_react_notifications_1.ToastComponent, { className: 'ai-toast', width: 420, ref: function (toast) { return toastInstance = toast; }, content: contentTemplate, created: toastCreated.bind(this), position: { X: "Right", Y: "Top" }, timeOut: 0, newestOnTop: true }));
}
exports.default = AIToast;
;
