import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TitleBar } from './title-bar';
import './default.component.css';
import { weblayout } from './data';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
DocumentEditorContainerComponent.Inject(Toolbar,Ribbon);

interface Finding {
    bookmark: string;
    pageNumber: number;
    preview: string;
    color: string;
}

const PARAGRAPHS = [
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

// tslint:disable:max-line-length
interface ContentNavigationState {
    activeIndex: number;
    findings: Finding[];
    selectedText: string;
}

class ContentNavigation extends React.Component<{}, ContentNavigationState> {
  private docxEditorRef = React.createRef<any>();
  private titleBar: TitleBar;
  private hostUrl: string = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
  private createBookmarksTimer: ReturnType<typeof setTimeout>;

  constructor(props: {}) {
    super(props);

    this.state = {
      activeIndex: 0,
      findings: [],
      selectedText: ""
    };
  }

  componentDidMount(): void {
    this.renderComplete();

    this.createBookmarksTimer = setTimeout(() => {
      this.createBookmarks();
    }, 500);
  }

  componentWillUnmount(): void {
    if (this.createBookmarksTimer) {
      clearTimeout(this.createBookmarksTimer);
    }
  }

  onCreate = (): void => {
    if (!this.docxEditorRef.current)
      return;

    this.docxEditorRef.current.documentEditor.open(JSON.stringify(weblayout));
    this.docxEditorRef.current.documentEditor.documentName = "Content Navigation";
    this.docxEditorRef.current.documentEditorSettings.showRuler = true;
    this.docxEditorRef.current.documentEditorSettings.showNavigationPane = false;
    this.docxEditorRef.current.documentEditor.pageOutline = "#E0E0E0";
    this.docxEditorRef.current.documentEditor.acceptTab = true;
    this.docxEditorRef.current.documentEditor.resize();

    if (this.titleBar)
      this.titleBar.updateDocumentTitle();

    this.docxEditorRef.current.documentChange = (): void => {
      this.docxEditorRef.current.documentEditor.focusIn();
    };
  };

  renderComplete = (): void => {
    this.titleBar = new TitleBar(
      document.getElementById("documenteditor_titlebar"),
      this.docxEditorRef.current.documentEditor,
      true
    );
    this.titleBar.showButtons(false);
  };

  getPreview = (text: string) => {
    return text.split(" ").slice(0, 8).join(" ") + "...";
  };

  createBookmarks = () => {
    const editor = this.docxEditorRef.current?.documentEditor;

    if (!editor) {
      return;
    }

    const data: Finding[] = [];

    PARAGRAPHS.forEach((item) => {
      editor.search.findAll(item.text);

      const results = editor.search.searchResults;

      if (results.length > 0) {
        editor.search.searchResults.index = 0;

        const pageNumber = editor.selection.startPage;

        editor.selection.characterFormat.highlightColor =
          "Yellow";

        editor.editor.insertBookmark(item.bookmark);

        data.push({
          bookmark: item.bookmark,
          pageNumber,
          preview: this.getPreview(item.text),
          color: item.color
        });
      }

      results.clear();
    });

    editor.selection.moveToDocumentStart();
    editor.isReadOnly = true;

    this.setState({
      findings: data
    });
  };

  navigateToBookmark = (
    bookmark: string,
    index: number
  ) => {
    const editor = this.docxEditorRef.current?.documentEditor;

    if (!editor) {
      return;
    }

    editor.selection.selectBookmark(bookmark);

    this.setState({
      activeIndex: index
    });
  };

  nextHighlight = () => {
    if (this.state.findings.length === 0) {
      return;
    }

    const nextIndex =
      (this.state.activeIndex + 1) % this.state.findings.length;

    this.navigateToBookmark(
      this.state.findings[nextIndex].bookmark,
      nextIndex
    );
  };

  fileMenuItemClick = (args): void => {
    if (args.item.id) {
        let value: string = args.item.id;
        let sampleName: string = this.docxEditorRef.current.documentEditor.documentName === '' ? 'sample' : this.docxEditorRef.current.documentEditor.documentName;
        switch (value) {
            case 'docx':
                this.docxEditorRef.current.documentEditor.save(sampleName, 'Docx');
                break;
            case 'sfdt':
                this.docxEditorRef.current.documentEditor.save(sampleName, 'Sfdt');
                break;
            case 'text':
                this.docxEditorRef.current.documentEditor.save(sampleName, 'Txt');
                break;
            case 'dotx':
                this.docxEditorRef.current.documentEditor.save(sampleName, 'Dotx');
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
  }

  formatSave = (type: string): void => {
    createSpinner({
        target: document.getElementById('container')
    });
    showSpinner(document.getElementById('container'));
    let format: string = type;
    let url = this.docxEditorRef.current.documentEditor.serviceUrl + 'Export';
    let http = new XMLHttpRequest();
    http.open('POST', url);
    http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    http.responseType = 'blob';

    let sfdt = {
        Content: this.docxEditorRef.current.documentEditor.serialize(),
        Filename: this.docxEditorRef.current.documentEditor.documentName,
        Format: '.' + format,
    };

    http.onload = (): void => {
        if (http.status === 200) {
            let responseData = http.response;
            let blobUrl = URL.createObjectURL(responseData);
            let downloadLink = document.createElement('a');
            downloadLink.href = blobUrl;
            downloadLink.download = this.docxEditorRef.current.documentEditor.documentName + '.' + format.toLowerCase();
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
  }

  render() {
    const {
      activeIndex,
      findings
    } = this.state;

    return (
      <div className='control-pane'>
        <div className="col-lg-9 control-section">
          <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
          <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
            <DocumentEditorContainerComponent
              id="container"
              ref={this.docxEditorRef}
              height="100%"
              toolbarMode="Ribbon"
              serviceUrl={this.hostUrl}
              enableToolbar={true}
              created={this.onCreate}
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
        <div className="col-lg-3" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
          <div className="property-panel-header">Findings in document</div>
          <table id="property" title="Content Navigation">
            <tbody>
              <tr>
                <td>
                  <div style={{ paddingBottom: '10px' }}>
                    <b>{findings.length} hits</b>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ height: '250px', overflow: 'auto', border: '1px solid #ddd', padding: '10px' }}>
                    {findings.map((item, index) => (
                      <div
                        key={item.bookmark}
                        style={{
                          padding: '8px',
                          marginBottom: '8px',
                          backgroundColor: activeIndex === index ? '#f0f0f0' : '#fff',
                          border: '1px solid #e0e0e0',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                        onClick={() =>
                          this.navigateToBookmark(
                            item.bookmark,
                            index
                          )
                        }
                      >
                        <span
                            style={{ backgroundColor: item.color,
                            top: '14px',
                            left: '0px',
                            width: '4px',
                            height: '48px',
                            borderRadius: '4px' }}
                            aria-hidden="true"
                            >              
                        </span>
                        <div style={{ fontWeight: '600', marginBottom: '4px' }}>
                          Page {item.pageNumber}
                        </div>
                        <div style={{ fontSize: '12px', color: '#666' }}>
                          {item.preview}
                        </div>
                      </div>
                    ))}
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ paddingTop: '10px' }}>
                    <ButtonComponent id="nextHighlight" onClick={this.nextHighlight.bind(this)}>Next Highlight</ButtonComponent>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div id="action-description">
          <p>This example demonstrates how to highlight content in a DOCX Editor and navigate between highlighted occurrences through an interactive content navigation experience.</p>
        </div>
        <div id="description">
          <p>This example showcases content navigation capabilities in the Document Editor, including:</p>
          <p><strong>Key Features</strong></p>
          <ul>
            <li>Find and highlight content in the document.</li>
            <li>Create bookmarks and navigate between findings.</li>
            <li>View findings with page numbers and previews in a navigation pane.</li>
          </ul>
          
          <p><strong>Documentation Links</strong></p>
          <ul>
          <li><p style={{ "display": "block" }}>
              <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/bookmark#select-and-navigate-to-a-bookmark" rel="noopener noreferrer">
              Content Navigation in React DOCX Editor</a></p>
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
         <style>
          {`
            .property-panel-header{
                padding-left: 18px;
                padding-bottom: 0px;
                border-left: 1px solid #e5e7eb;
            }

            .findings-panel {
                box-sizing: border-box;
                display: flex;
                flex: 0 0 300px;
                flex-direction: column;
                width: 100%;
                height: calc(100vh - 150px);
                padding: 0px 18px;
                overflow-y: auto;
                border-left: 1px solid #e5e7eb;
            }
          `}
          </style>
      </div>
    );
  }
}

export default ContentNavigation;
