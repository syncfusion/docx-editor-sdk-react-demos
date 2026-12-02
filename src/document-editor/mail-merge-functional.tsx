import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import './default.component.css';
import { mailmerge } from './data';
import { DialogUtility, Dialog } from '@syncfusion/ej2-react-popups';
import { Item, ClickEventArgs } from '@syncfusion/ej2-react-navigations';
import { ListView, SelectEventArgs, ListViewComponent } from '@syncfusion/ej2-react-lists';
DocumentEditorContainerComponent.Inject(Toolbar);
// tslint:disable:max-line-length
const MailMerge = () => {
    useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar: TitleBar;
    const onWrapText = (text: string): string => {
        let content: string = "";
        let index: number = text.lastIndexOf(" ");
        content = text.slice(0, index);
        text.slice(index);
        content += '<div class="e-de-text-wrap">' + text.slice(index) + "</div>";
        return content;
    };
    let toolbarOptions: object = [
        "New",
        "Open",
        "Separator",
        "Undo",
        "Redo",
        "Separator",
        {
            prefixIcon: "sf-icon-InsertMergeField",
            tooltipText: "Insert Field",
            text: onWrapText("Insert Field"),
            id: "InsertField",
        },
        {
            prefixIcon: "sf-icon-FinishMerge",
            tooltipText: "Merge Document",
            text: onWrapText("Merge Document"),
            id: "MergeDocument",
        },
        "Separator",
        "Image",
        "Table",
        "Hyperlink",
        "Bookmark",
        "TableOfContents",
        "Separator",
        "Header",
        "Footer",
        "PageSetup",
        "PageNumber",
        "Break",
        "Separator",
        "Find",
        "Separator",
        "Comments",
        "TrackChanges",
        "Separator",
        "LocalClipboard",
        "RestrictEditing",
        "Separator",
        "FormFields",
        "UpdateFields",
    ];
    let listview: any;
    let field: any;
    const closeFieldDialog = (): void => {
        insertFieldDialogObj.hide();
        container.current.documentEditor.focusIn();
    };
    let insertFieldDialogObj: Dialog = new Dialog({
        header: "Merge Field",
        content:
            '<div class="dialogContent">' +
            // tslint:disable-next-line:max-line-length
            '<label class="e-insert-field-label">Name:</label></br><input type="text" id="field_text" class="e-input" placeholder="Type a field to insert eg. FirstName">' +
            "</div>",
        showCloseIcon: true,
        isModal: true,
        width: "auto",
        height: "auto",
        close: closeFieldDialog,
        buttons: [
            {
                click: (): void => {
                    let fieldNameTextBox: any = document.getElementById("field_text");
                    let fieldName: any = fieldNameTextBox.value;
                    if (fieldName !== "") {
                        container.current.documentEditor.editor.insertField(
                            "MERGEFIELD " + fieldName + " \\* MERGEFORMAT"
                        );
                    }
                    insertFieldDialogObj.hide();
                    container.current.documentEditor.focusIn();
                },
                buttonModel: {
                    content: "Ok",
                    cssClass: "e-flat",
                    isPrimary: true,
                },
            },
            {
                click: (): void => {
                    insertFieldDialogObj.hide();
                    container.current.documentEditor.focusIn();
                },
                buttonModel: {
                    content: "Cancel",
                    cssClass: "e-flat",
                },
            },
        ],
    });
    let Data: {
        text: string;
        category: string;
        htmlAttributes: { draggable: boolean };
    }[];
    const onLoadDefault = (): void => {
        container.current.documentEditor.open(JSON.stringify(mailmerge));
        container.current.documentEditor.documentName = "Mail Merge";
        container.current.documentEditorSettings.showRuler = true;
        let item: any = toolbarOptions;
        container.current.toolbarItems = item;
        titleBar.updateDocumentTitle();
        container.current.documentChange = (): void => {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        document
            .getElementById("listview")
            .addEventListener("dragstart", (event: any): void => {
                event.dataTransfer.setData("Text", event.target.innerText);
                event.target.classList.add("de-drag-target");
            });
        // Prevent default drag over for document editor element
        document
            .getElementById("container")
            .addEventListener("dragover", (event: any): void => {
                event.preventDefault();
            });

        // Drop Event for document editor element
        document.getElementById("container").addEventListener("drop", (e: any) => {
            let text: string = e.dataTransfer.getData("Text");
            container.current.documentEditor.selection.select({
                x: e.offsetX,
                y: e.offsetY,
                extend: false,
            });
            insertField(text);
        });
        document.addEventListener("dragend", (event: any) => {
            if (event.target.classList.contains("de-drag-target")) {
                event.target.classList.remove("de-drag-target");
            }
        });
        Data = [
            {
                text: "ProductName",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "ShipName",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "CustomerID",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "Quantity",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "UnitPrice",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "Discount",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "ShipAddress",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "ShipCity",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "ShipCountry",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "OrderId",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
            {
                text: "OrderDate",
                category: "Drag or click the field to insert.",
                htmlAttributes: { draggable: true },
            },
        ];
        let listDivElement: HTMLElement = document.getElementById("listview");
        const onSelect = (args: SelectEventArgs) => {
            let fieldName: any = args.text;
            listView.selectItem(undefined);
            insertField(fieldName);
        };
        let listView: ListView = new ListView({
            dataSource: Data,
            fields: { tooltip: "category" },
            select: onSelect.bind(this),
        });
        listView.appendTo(listDivElement);
        container.current.toolbarClick = (args: ClickEventArgs): void => {
            switch (args.item.id) {
                case "MergeDocument":
                    mergeDocument();
                    break;
                case "InsertField":
                    showInsertFielddialog(container);
                    break;
            }
        };
    };
    const mergeDocument = (): void => {
        container.current.documentEditor.saveAsBlob("Docx").then((blob: Blob) => {
            let exportedDocumment: Blob = blob;
            let fileReader: any = new FileReader();
            fileReader.onload = (): void => {
                let base64String: any = fileReader.result;
                let responseData: any = {
                    fileName: container.current.documentEditor.documentName + ".docx",
                    documentData: base64String,
                };
                // let waitingPopUp:HTMLElement = document.getElementById('waiting-popup');
                // let inActiveDiv:HTMLElement = document.getElementById('popup-overlay');
                showHideWaitingIndicator(true);
                let baseUrl: string =
                    "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/MailMerge";
                let httpRequest: XMLHttpRequest = new XMLHttpRequest();
                httpRequest.open("POST", baseUrl, true);
                httpRequest.setRequestHeader(
                    "Content-Type",
                    "application/json;charset=UTF-8"
                );
                httpRequest.onreadystatechange = () => {
                    if (httpRequest.readyState === 4) {
                        if (httpRequest.status === 200 || httpRequest.status === 304) {
                            container.current.documentEditor.open(httpRequest.responseText);
                        } else {
                            // Failed to merge document
                            DialogUtility.alert({
                                title: "Information",
                                content: "failure to merge document",
                                showCloseIcon: true,
                                closeOnEscape: true,
                            });
                        }
                        showHideWaitingIndicator(false);
                    }
                };
                httpRequest.send(JSON.stringify(responseData));
            };
            fileReader.readAsDataURL(blob);
        });
    };
    const showHideWaitingIndicator = (show: boolean) => {
        let waitingPopUp: HTMLElement = document.getElementById("waiting-popup");
        let inActiveDiv: HTMLElement = document.getElementById("popup-overlay");
        inActiveDiv.style.display = show ? "block" : "none";
        waitingPopUp.style.display = show ? "block" : "none";
    };
    const showInsertFielddialog = (container): void => {
        let instance: any = this;
        if (
            document.getElementById("insert_merge_field") === null ||
            document.getElementById("insert_merge_field") === undefined
        ) {
            let fieldcontainer: any = document.createElement("div");
            fieldcontainer.id = "insert_merge_field";
            document.body.appendChild(fieldcontainer);
            insertFieldDialogObj.appendTo("#insert_merge_field");
            fieldcontainer.parentElement.style.position = "fixed";
            fieldcontainer.style.width = "auto";
            fieldcontainer.style.height = "auto";
        }
        insertFieldDialogObj.close = (): void => {
            container.documentEditor.focusIn();
        };
        insertFieldDialogObj.beforeOpen = (): void => {
            container.documentEditor.focusIn();
        };
        insertFieldDialogObj.show();
        let fieldNameTextBox: any = document.getElementById("field_text");
        fieldNameTextBox.value = "";
    };
    const insertField = (fieldName: any) => {
        let fileName: any = fieldName
            .replace(/\n/g, "")
            .replace(/\r/g, "")
            .replace(/\r\n/g, "");
        let fieldCode: any = "MERGEFIELD  " + fileName + "  \\* MERGEFORMAT ";
        container.current.documentEditor.editor.insertField(
            fieldCode,
            "«" + fieldName + "»"
        );
        container.current.documentEditor.focusIn();
    };
    const onSelect = (args: SelectEventArgs) => {
        let fieldName: any = args.text;
        //this.listview.selectItem(undefined);
        insertField(fieldName);
    };
    const rendereComplete = (): void => {
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            container.current.documentEditor,
            true
        );
        onLoadDefault();
    };
    return (
        <div className="control-pane">
            <div className="control-section">
                <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
                <div
                    className="col-lg-2 control-section"
                    style={{
                        paddingRight: "inherit",
                        paddingTop: "0px",
                        paddingLeft: "5px",
                        height: "590px"
                    }}
                >
                    <h5>
                        <label
                            style={{ display: "block", margin: "1px", paddingTop: "5px" }}
                        >
                            Select Field to Insert
                        </label>
                    </h5>
                    <div id="listview"></div>
                </div>
                <div
                    className="col-lg-10 control-section"
                    style={{"display":"block", "height": "calc(100vh - 230px)"}}
                >
                    <DocumentEditorContainerComponent
                        id="container"
                        ref={container}
                        style={{ display: "block" }}
                        height={"100%"}
                        serviceUrl={hostUrl}
                        enableToolbar={true}
                        locale="en-US"
                    />
                </div>
            </div>

            <div className="overlay" id="popup-overlay"></div>
            <div id="waiting-popup">
                <svg className="circular" height="40" width="40">
                    <circle
                        className="circle-path"
                        cx="25"
                        cy="25"
                        r="20"
                        fill="none"
                        strokeWidth="6"
                        strokeMiterlimit="10"
                    />
                </svg>
            </div>
            <div id="action-description">
                <p>
                    This example demonstrates the mail merge operation in DocumentEditor.
                    Use the "Merge Document" toolbar button to perform the mail merge
                    operation.
                </p>
            </div>
            <div id="description">
                <p>Mail merge feature in the DocumentEditor.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Fields can be inserted using API.</li>
                    <li>
                        Document generated is mail merged by Syncfusion DocIO on the
                        server-side.
                    </li>
                    <li>Merged document is opened in the DocumentEditor.</li>
                </ul>
                
                <p><strong>Documentation Links</strong></p>
                <ul>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/fields#adding-fields" rel="noopener noreferrer">
                    Adding Merge Fields in React DOCX Editor</a></p>
                </li>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default" rel="noopener noreferrer">
                    API Reference</a></p>
                </li>
                </ul>
                <p style={{ "display": "block" }}>Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the {" "}
                    <a target="_blank" href="https://www.syncfusion.com/docx-editor-sdk/react-docx-editor" rel="noopener noreferrer">
                     React DOCX Editor</a> page.</p>
            </div>
        </div>
    );
}
export default MailMerge;
