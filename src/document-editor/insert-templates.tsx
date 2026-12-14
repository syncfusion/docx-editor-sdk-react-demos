import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import {
    DocumentEditorContainerComponent,
    Toolbar,
    Ribbon
} from '@syncfusion/ej2-react-documenteditor';
import { ListViewComponent, SelectEventArgs } from '@syncfusion/ej2-react-lists';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { TitleBar } from './title-bar';
import {
    insertTemplates_Initial,
    insertTemplates_CoverPage,
    insertTemplates_Acceptance,
    insertTemplates_Confidentiality,
    insertTemplates_IntellectualProp,
    insertTemplates_Warranty,
    insertTemplates_ServiceLevels,
    insertTemplates_ChangeControl,
    insertTemplates_SLATargets
} from './data';
import './default.component.css';

DocumentEditorContainerComponent.Inject(Toolbar, Ribbon);

const templateListData =[
    {
        text: "Cover Page",
        description: "Provides the key details of the agreement.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 1,
        SfdtObject: insertTemplates_CoverPage
    },
    {
        text: "Acceptance",
        description: "Defines the criteria for deliverable acceptance.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 2,
        SfdtObject: insertTemplates_Acceptance
    },
    {
        text: "Confidentiality & Data Protection",
        description: "Governs confidential information, privacy, and data security requirements.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 3,
        SfdtObject: insertTemplates_Confidentiality
    },
    {
        text: "Intellectual Property",
        description: "Establishes ownership of intellectual property rights.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 4,
        SfdtObject: insertTemplates_IntellectualProp
    },
    {
        text: "Warranty & Liability",
        description: "Outlines warranty obligations and liability limitations.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 5,
        SfdtObject: insertTemplates_Warranty
    },
    {
        text: "Service Levels",
        description: "Defines agreed service performance standards.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 6,
        SfdtObject: insertTemplates_ServiceLevels
    },
    {
        text: "Change Control & Subcontracting",
        description: "Governs project changes and subcontracting arrangements.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 7,
        SfdtObject: insertTemplates_ChangeControl
    },
    {
        text: "SLA Targets",
        description: "Specifies service response and resolution commitments.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 8,
        SfdtObject: insertTemplates_SLATargets
    }
];

interface State {
    isDialogOpen: boolean;
    viewTemplateName: string;
}

export class InsertTemplates extends SampleBase<{}, State> {
    private hostUrl: string =
        'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    public container: DocumentEditorContainerComponent;
    public titleBar: TitleBar;
    public listRef: ListViewComponent;
    private dialogRef: DialogComponent | null = null;
    private viewContainerRef: DocumentEditorContainerComponent | null = null;

    constructor(props: {}) {
        super(props);

        this.state = {
            isDialogOpen: false,
            viewTemplateName: "Preview Template"
        };
    }

    openDoc(fragmentName: string): void {
        const sfdtObj = this.getSfdtObjectByText(fragmentName);
        if (!sfdtObj) {
            return;
        }

        this.setState({ viewTemplateName: fragmentName });
        this.setState({ isDialogOpen: true });

        setTimeout(() => {
            this.viewContainerRef?.documentEditor.open(JSON.stringify(sfdtObj));
            this.viewContainerRef?.documentEditor.resize();
        }, 0);
    }

    dialogOpen(): void {
        this.setState({ isDialogOpen: true });

        setTimeout(() => {
            this.viewContainerRef?.documentEditor?.resize();
        }, 0);
    }

    dialogClose(): void {
        this.setState({ isDialogOpen: false });
    }

    getSfdtObjectByText = (searchText) => {
        const item = templateListData.find(obj => obj.text === searchText);
        return item ? item.SfdtObject : null;
    };

    getSfdtObjectById = (id) => {
        const item = templateListData.find(obj => obj.id.toString() === id.toString());
        return item ? item.SfdtObject : null;
    };

    pasteSfdt(idOrText: string | number): void {
        if (!this.container) {
            return;
        }

        let sfdtObj = this.getSfdtObjectById(idOrText);
        if (!sfdtObj) {
            sfdtObj = this.getSfdtObjectByText(idOrText.toString());
        }

        if (sfdtObj != null) {
            this.container.documentEditor.editor.paste(JSON.stringify(sfdtObj));
            this.container.documentEditor.focusIn();
        }
        if (this.listRef) {
            this.listRef.selectItem(undefined);
        }
    }

    public rendereComplete(): void {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new TitleBar(
            document.getElementById('documenteditor_titlebar'),
            this.container.documentEditor,
            true
        );
        this.onLoadDefault();
        this.titleBar.showButtons(false);

        const listDivElement = document.getElementById('listView');
        if (listDivElement) {
            listDivElement.addEventListener('click', (e: MouseEvent) => {
                const target = e.target as HTMLElement;
                const button = target.closest('.e-de-view-btn') as HTMLElement | null;

                if (button) {
                    e.stopPropagation();
                    e.preventDefault();
                    const id = button.getAttribute('data-id');
                    const row = templateListData.find(
                        (x) => x.id.toString() === id
                    );
                    if (row) {
                        this.openDoc(row.text);
                    }
                }
                else {
                    const docRow = target.closest('.doc-row') as HTMLElement | null;
                    if (docRow) {
                        e.stopPropagation();
                        e.preventDefault();
                        const id = docRow.getAttribute('data-id');
                        const row = templateListData.find((x) => x.id.toString() === id);
                        if (row) {
                            this.pasteSfdt(row.text);
                        }
                    }
                }
            });

            listDivElement.addEventListener('dragstart', (event: DragEvent) => {
                const target = event.target as HTMLElement;
                const fragmentName = target.innerText.split('\n')[0];
                if (fragmentName) {
                    event.dataTransfer.setData('Text', fragmentName);
                    target.classList.add('de-drag-target');
                }
            });
            document.getElementById('container').addEventListener('dragover', (event: DragEvent) => {
                event.preventDefault();
            });
            document.getElementById('container').addEventListener('drop', (event: DragEvent) => {
                event.preventDefault();
                const fragmentName = event.dataTransfer.getData('Text');
                this.container.documentEditor.selection.select({
                    x: event.offsetX,
                    y: event.offsetY,
                    extend: false,
                });
                const row = templateListData.find((x) => x.text === fragmentName);
                if (row) {
                    this.pasteSfdt(row.id);
                }
            });
            document.addEventListener('dragend', (event: DragEvent) => {
                const target = event.target as HTMLElement;
                if (target && target.classList.contains('de-drag-target')) {
                    target.classList.remove('de-drag-target');
                }
            });
        }
    }

    public onLoadDefault = (): void => {
        this.container.documentEditor.open(JSON.stringify(insertTemplates_Initial));
        this.container.documentEditor.documentName = 'Insert Templates';
        this.container.documentEditorSettings.showRuler = true;
        this.container.documentEditor.showRestrictEditingPane(false);
        this.titleBar.updateDocumentTitle();
        this.container.documentChange = (): void => {
            this.titleBar.updateDocumentTitle();
            this.container.documentEditor.focusIn();
        };
    };

    fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            let sampleName = this.container.documentEditor.documentName === '' ? 'sample' : this.container.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    this.container.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    this.container.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    this.container.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    this.container.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    this.formatSave('Pdf');
                    break;
                case 'html':
                    this.formatSave('Html');
                    break;
                case 'odt':
                    this.formatSave('Odt');
                    break;
                case 'md':
                    this.formatSave('Md');
                    break;
                case 'rtf':
                    this.formatSave('Rtf');
                    break;
                case 'wordml':
                    this.formatSave('Xml');
                    break;
            }
        }
    };

    formatSave = (type: string): void => {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url = this.container.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: this.container.documentEditor.serialize(),
            Filename: this.container.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = this.container.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                hideSpinner(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                hideSpinner(document.getElementById('container'));
            }
        };

        http.send(JSON.stringify(sfdt));
    };

    public itemTemplate = (data: any) => (
        <div
            className="doc-row"
            data-id={data.id}
            style={{
                display: 'flex',
                alignItems: 'flex-start',
                width: '100%',
                padding: '6px 4px',
                boxSizing: 'border-box',
                gap: '8px'
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    minWidth: 0,
                    lineHeight: 1.3
                }}
            >
                <span
                    className="doc-title"
                    title={data.text}
                    style={{
                        fontWeight: 600,
                        fontSize: '13px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                    }}
                >
                    {data.text}
                </span>
                <span
                    className="doc-desc"
                    title={data.description}
                    style={{
                        fontSize: '11px',
                        color: '#6b7280',
                        marginTop: '2px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        wordBreak: 'break-word'
                    }}
                >
                    {data.description}
                </span>
            </div>

            <ButtonComponent
                type="button"
                className="e-de-view-btn"
                data-id={data.id}
                title="View Template"
                aria-label="View Template"
                style={{
                    marginLeft: 'auto',
                    flexShrink: 0,
                    fontWeight: 400,
                    background: 'transparent', boxShadow: 'none',
                    borderColor: 'transparent', borderRadius: '0px',
                    color: 'inherit', fontSize: '16px',
                    padding: '2px 4px',
                    lineHeight: 1
                }}
            >
                <span className="e-icons e-eye"></span>
            </ButtonComponent>
        </div>
    );

    public render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
                    <div
                        className="col-lg-3 control-section"
                        style={{
                            paddingRight: 'inherit',
                            paddingTop: '0px',
                            paddingLeft: '5px',
                            height: 'calc(100vh - 230px)',
                            overflowBlock: 'auto'
                        }}
                    >
                        <h5>
                            <label style={{ display: 'block', margin: '1px', paddingTop: '5px' }}>
                                Insert Templates by Click or Drag
                            </label>
                        </h5>
                        <ListViewComponent
                            id="listView"
                            ref={(scope) => {
                                this.listRef = scope;
                            }}
                            dataSource={templateListData}
                            cssClass="e-de-template-list"
                            template={this.itemTemplate}
                        />
                    </div>
                    <div
                        className="col-lg-9 control-section"
                        style={{ display: 'block', height: 'calc(100vh - 230px)', padding: '10px' }}
                    >
                        <DocumentEditorContainerComponent
                            id="container"
                            ref={(scope) => {
                                this.container = scope;
                            }}
                            style={{ display: 'block' }}
                            height="100%"
                            toolbarMode="Ribbon"
                            serviceUrl={this.hostUrl}
                            enableToolbar={true}
                            locale="en-US"
                            fileMenuItems={['New', 'Open', {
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
                            }, 'Print']}
                            fileMenuItemClick={this.fileMenuItemClick}
                        />
                    </div>
                </div>
                <DialogComponent
                    id="defaultDialog"
                    ref={(dialog) => {
                        this.dialogRef = dialog;
                    }}
                    visible={this.state.isDialogOpen}
                    minHeight={'90%'}
                    width={'90%'}
                    height={'90%'}
                    isModal={true}
                    open={this.dialogOpen.bind(this)}
                    close={this.dialogClose.bind(this)}
                >
                    <div>
                        <div className="e-de-ctn-title" style={{ display: 'flow-root', height: '36px', paddingLeft: '15px', paddingTop: '5px' }}>
                        <label style={{ float:'left', fontSize: '12px', lineHeight: '26px', fontWeight: 400, textOverflow: 'ellipsis', 
                            whiteSpace: 'pre', overflow: 'hidden', userSelect: 'none' }} title={this.state.viewTemplateName}>
                            {this.state.viewTemplateName}
                        </label>
                            <ButtonComponent
                                style={{
                                    float: 'right',
                                    fontWeight: 400,
                                    background: 'transparent',
                                    boxShadow: 'none',
                                    borderColor: 'transparent',
                                    borderRadius: '0px',
                                    color: 'inherit',
                                    fontSize: '12px'
                                }}
                                title="Close"
                                ref={(btn) => {
                                    if (btn?.element) {
                                        btn.element.onclick = () => {
                                            this.setState({ isDialogOpen: false });
                                        };
                                    }
                                }}
                            >
                                <span className='e-icons e-close'></span>
                            </ButtonComponent>
                        </div>

                        <div style={{ display: 'block', height: 'calc(100vh - 180px)' }}>
                            <DocumentEditorContainerComponent
                                showPropertiesPane={false}
                                id="viewContainer"
                                ref={(container) => {
                                    this.viewContainerRef = container;
                                }}
                                height="100%"
                                style={{ display: 'block' }}
                                serviceUrl={this.hostUrl}
                                restrictEditing={true}
                                zIndex={3000}
                                enableToolbar={false}
                                locale="en-US"
                            />
                        </div>
                    </div>
                </DialogComponent>

                <div id="action-description">
                    <p>This example demonstrates how to insert a selected template at the current cursor position by clicking a template item or dragging and dropping it into the DOCX Editor.</p>
                </div>
                <div id="description">
                    <p>This example showcases the template insertion capabilities of the DOCX Editor, including:</p>
                    <p>
                        <strong>Key Features</strong>
                    </p>
                    <ul>
                        <li>Insert template content at the current cursor position</li>
                        <li>Drag and drop templates directly into the editor</li>
                        <li>Preview templates in read-only mode</li>
                    </ul>

                    <p>
                        <strong>Documentation Links</strong>
                    </p>
                    <ul>
                        <li>
                            <p style={{ display: 'block' }}>
                                <a
                                    target="_blank"
                                    href="https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/insert-text-in-current-position"
                                    rel="noopener noreferrer"
                                >
                                    Insert content at cursor
                                </a>
                            </p>
                        </li>
                        <li>
                            <p style={{ display: 'block' }}>
                                <a
                                    target="_blank"
                                    href="https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/read-by-default"
                                    rel="noopener noreferrer"
                                >
                                    Open document in read only mode
                                </a>
                            </p>
                        </li>
                        <li>
                            <p style={{ display: 'block' }}>
                                <a
                                    target="_blank"
                                    href="https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default"
                                    rel="noopener noreferrer"
                                >
                                    API Reference
                                </a>
                            </p>
                        </li>
                    </ul>
                    <p style={{ display: 'block' }}>
                        Looking for the full React DOCX Editor overview, features, pricing,
                        and documentation? Visit the{' '}
                        <a
                            target="_blank"
                            href="https://www.syncfusion.com/docx-editor-sdk/react-docx-editor"
                            rel="noopener noreferrer"
                        >
                            React DOCX Editor
                        </a>{' '}
                        page.
                    </p>
                </div>
                <style>
                    {`
                        .e-de-template-list .e-list-item {
                            height: auto !important;
                        }

                        .doc-row {
                            display: flex;
                            align-items: center;
                            width: 100%;
                        }

                        .doc-title {
                            flex: 1;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            white-space: nowrap;
                        }

                        .e-de-view-btn {
                            margin-left: auto;
                        }
                    `}
                </style>
            </div>
        );
    }
}
