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
exports.WritingAssist = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var sample_base_2 = require("../common/sample-base");
var ej2_react_notifications_1 = require("@syncfusion/ej2-react-notifications");
/* custom code start*/
/* custom code end*/
var WritingAssist = /** @class */ (function (_super) {
    __extends(WritingAssist, _super);
    function WritingAssist() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    WritingAssist.prototype.componentDidMount = function () {
        (0, sample_base_2.updateAISampleSection)();
    };
    WritingAssist.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("img", { src: 'src/document-editor/images/writing-assist.gif', width: '100%', alt: "Showcase writing assist Gif", height: '100%' })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "The Writing Assist feature is designed to generate new content based on user-provided ideas or prompts, seamlessly integrating the content into the document editor.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null, "The Writing Assist feature is designed to generate new content based on user-provided ideas or prompts, seamlessly integrating the content into the document editor. This tool, available in the React Document Editor, assists users in expanding their ideas by generating relevant text, ensuring a smooth writing process. Simply provide an idea or topic, and the Writing Assist will suggest content that can be directly inserted into your document."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Content Generation:"),
                    " Writing Assist takes user input, such as a brief idea or keyword, and generates new content that aligns with the theme. This feature aids in content creation, helping users develop their thoughts into fully-formed paragraphs or sections within the document."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Idea Expansion:"),
                    " Users can rely on Writing Assist to expand on initial concepts, offering detailed elaborations or additional perspectives that can enhance the quality of the writing. It is ideal for overcoming writer\u2019s block and ensuring comprehensive coverage of a topic."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Seamless Insertion:"),
                    " Once the content is generated, it can be effortlessly inserted into the document at the cursor's position, allowing users to maintain the flow of their writing without disruption."),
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
    return WritingAssist;
}(sample_base_1.SampleBase));
exports.WritingAssist = WritingAssist;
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
