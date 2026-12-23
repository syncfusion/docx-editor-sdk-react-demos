import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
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
const ContentNavigationFunctional = () => {

  useEffect(() => {
    updateSampleSection();
    renderComplete();
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [findings, setFindings] = useState<Finding[]>([]);
  const bookmarkRef = useRef("");

  const hostUrl: string = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
  const docxEditorRef = useRef<any>(null);

  let titleBar: TitleBar;

  const onCreate =(): void =>{
    if(!docxEditorRef.current)
      return;
    docxEditorRef.current.documentEditor.open(JSON.stringify(weblayout));
    docxEditorRef.current.documentEditor.documentName = "Content Navigation";
    docxEditorRef.current.documentEditorSettings.showRuler = true;
    docxEditorRef.current.documentEditorSettings.showNavigationPane = false;
    docxEditorRef.current.documentEditor.pageOutline = "#E0E0E0";
    docxEditorRef.current.documentEditor.acceptTab = true;
    docxEditorRef.current.documentEditor.resize();
    if(titleBar)
      titleBar.updateDocumentTitle();
    docxEditorRef.current.documentChange = (): void => {     
      docxEditorRef.current.documentEditor.focusIn();
    };
  };

  const renderComplete = (): void => {
    // isShareNeeded=true hides the 'Open' button in the title bar while keeping
    // 'Download' (Export) and 'Print' visible — same as the Advanced Exporting sample.
    titleBar = new TitleBar(
        document.getElementById("documenteditor_titlebar"),
        docxEditorRef.current.documentEditor,
        true
    );
  };

  const fileMenuItemClick = (args): void => {
    if (args.item.id) {
        let value: string = args.item.id;
        let sampleName: string = docxEditorRef.current.documentEditor.documentName === '' ? 'sample' : docxEditorRef.current.documentEditor.documentName;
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
  }

  const formatSaveLocal = (type: string): void => {
    createSpinner({
        target: document.getElementById('container')
    });
    showSpinner(document.getElementById('container'));
    let format: string = type;
    let url = docxEditorRef.current.documentEditor.serviceUrl + 'Export';
    let http = new XMLHttpRequest();
    http.open('POST', url);
    http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    http.responseType = 'blob';

    let sfdt = {
        Content: docxEditorRef.current.documentEditor.serialize(),
        Filename: docxEditorRef.current.documentEditor.documentName,
        Format: '.' + format,
    };

    http.onload = (): void => {
        if (http.status === 200) {
            let responseData = http.response;
            let blobUrl = URL.createObjectURL(responseData);
            let downloadLink = document.createElement('a');
            downloadLink.href = blobUrl;
            downloadLink.download = docxEditorRef.current.documentEditor.documentName + '.' + format.toLowerCase();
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

  useEffect(() => {
      const timer = setTimeout(() => {
          createBookmarks();
      }, 500);   

      return () => clearTimeout(timer);

  }, []);

  const getPreview = (text: string) => {
      return text.split(" ").slice(0, 8).join(" ") + "...";
  };

  const createBookmarks = () => {
      const editor = docxEditorRef.current?.documentEditor;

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

  const navigateToBookmark = (
      bookmark: string,
      index: number
  ) => {
      const editor = docxEditorRef.current?.documentEditor;

      if (!editor) {
          return;
      }

      editor.selection.selectBookmark(bookmark);
      setActiveIndex(index);
  };

  const nextHighlight = () => {
      if (findings.length === 0) {
          return;
      }

      const nextIndex =
          (activeIndex + 1) % findings.length;

      navigateToBookmark(
          findings[nextIndex].bookmark,
          nextIndex
      );
  }; 

  return (
      <div className="control-pane">
        <div className="row">
          <div className="col-lg-9 control-section" id="target">
            <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
            <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
              <DocumentEditorContainerComponent
                  id="container"
                  ref={docxEditorRef}
                  height="100%"
                  toolbarMode="Ribbon"
                  serviceUrl={hostUrl}
                  enableToolbar={true}
                  showPropertiesPane={false}
                  toolbarItems={[
                      'Undo', 'Redo', 'Separator',
                      'Image', 'Table', 'Hyperlink', 'Bookmark', 'TableOfContents', 'Separator',
                      'Header', 'Footer', 'PageSetup', 'PageNumber', 'Break', 'Separator',
                      'Find', 'Separator',
                      'Comments', 'TrackChanges', 'Separator',
                      'LocalClipboard', 'Separator',
                      'FormFields', 'UpdateFields'
                  ]}
                  created={onCreate}
                  fileMenuItems={[{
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
                  fileMenuItemClick={fileMenuItemClick}
              />             
            </div>
          </div>
          <div className="col-lg-3">
            <div className="property-panel-header"><b>Findings in document</b></div>
            <div className="findings-panel">
                <div className="hits-count">
                    <b>{findings.length} hits</b>
                </div>

                <div className="divider"></div>

                {findings.map((item, index) => (
                    <div
                        key={item.bookmark}
                        className={`finding-card ${activeIndex === index
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            navigateToBookmark(
                                item.bookmark,
                                index
                            )
                        }
                    >
                        <span
                            style={{ backgroundColor: item.color }}
                            aria-hidden="true"
                            className="finding-indicator"
                            >              
                        </span>
                        <div className="result-page">
                            Page {item.pageNumber}
                        </div>

                        <div className="result-highlight">
                            {item.preview}
                        </div>
                    </div>
                ))}

                <ButtonComponent
                    className="action-button"
                    onClick={nextHighlight}
                >
                    Next Highlight
                </ButtonComponent>
            </div>            
        </div>
        {/* Sample Description */} 
        <div id="action-description"> 
        <p>This example demonstrates how to highlight content in a DOCX Editor and navigate between highlighted occurrences through an interactive content navigation experience.</p> 
        </div> 
        <div id="description"> 
        <p>This example showcases content navigation capabilities in the Document Editor, including:</p>
        <p><strong>Key Features</strong></p>
        <ul> 
          <li>Find and highlight content in the document.</li> 
          <li>Create bookmarks and navigate between findings.</li> 
          <li>View findings with page numbers and content previews in a dedicated pane.</li> 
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

            .findings-panel h3 {
                margin: 0;
                color: inherit;
                font-size: 18px;
                font-weight: 600;
            }

            .hits-count {
                margin-top: 12px;
                margin-bottom: 20px;
                font-size: 14px;
            }

            .divider {
                flex: 0 0 auto;
                height: 1px;
                margin-bottom: 12px;
                background: #e5e7eb;
            }

            .empty-findings {
                padding: 20px 0;
                font-size: 14px;
            }

            .finding-card {
                position: relative;
                margin-bottom: 18px;
                padding: 14px 12px 18px 18px;
                border-bottom: 1px solid #e5e7eb;
                cursor: pointer;
                transition:
                    background-color 0.2s ease,
                    border-radius 0.2s ease;
            }

            .finding-card:last-of-type {
                border-bottom: none;
            }

            .finding-card:hover {
                border-radius: 8px;
            }

            .finding-card:focus-visible {
                border-radius: 8px;
                outline: none;
                box-shadow: 0 0 0 2px #2563eb;
            }

            .finding-card.active {
                background: rgba(99, 102, 241, 0.15);
                border-radius: 8px;
            }

            .finding-indicator {
                position: absolute;
                top: 14px;
                left: 0;
                width: 4px;
                height: 48px;
                border-radius: 4px;
            }

            .result-page {
                margin-bottom: 6px;
                font-size: 18px;
                font-weight: 700;
            }

            .result-highlight {
                font-size: 14px;
                line-height: 20px;
                letter-spacing: 0.3px;

                display: -webkit-box;
                line-clamp: 2;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }

            .action-button {
                width: 100%;
                min-height: 52px;
                margin-top: auto;
                font-size: 16px;
                background: #ffffff;
                border: 1px solid #d1d5db;
                border-radius: 10px;
                cursor: pointer;
                transition:
                    background-color 0.2s ease,
                    border-color 0.2s ease;
            }

            .action-button:hover:not(:disabled) {
                border-color: #9ca3af;
            }

            .action-button:disabled {
                cursor: not-allowed;
                opacity: 0.7;
            }

            .findings-panel::-webkit-scrollbar {
                width: 6px;
            }

            .findings-panel::-webkit-scrollbar-thumb {
                border-radius: 10px;
            }

            @@media screen and (max-width: 992px) {
                .content-navigation-layout {
                    display: block;
                }

                .findings-panel {
                    width: 100%;
                    height: calc(100vh - 150px);
                    min-height: 300px;
                    border-top: 1px solid #e5e7eb;
                    border-left: none;
                }

                .action-button {
                    margin-top: 14px;
                }
            }

            /* Buttons */

            .action-button {
              height: 52px;
              background: transparent;
              border: 1px solid rgba(128, 128, 128, 0.5);
              border-radius: 10px;
              margin-top: 14px;
              font-size: 16px;
              cursor: pointer;
              transition: all .2s ease;
            }

            .action-button:hover {
              border-color: rgba(128, 128, 128, 0.8);
            }

            .action-button:last-child {
              margin-top: 10px;
            }

            /* Optional scrollbar */

            .findings-panel::-webkit-scrollbar {
              width: 6px;
            }

            .findings-panel::-webkit-scrollbar-thumb {
              border-radius: 10px;
            }

            .highlight-link-dialog {
                padding: 10px;
            }

            .dialog-field {
                margin-bottom: 16px;
            }

            .dialog-label {
                display: block;
                margin-bottom: 6px;
                font-weight: 500;
            }

            .dialog-input,
            .dialog-select {
                width: 100%;
                padding: 8px;
                border: 1px solid #dcdcdc;
                border-radius: 4px;
                box-sizing: border-box;
            }

            .highlight-link-dialog-wrapper .e-dlg-header {
                font-weight: 600;
            }

            .highlight-link-dialog-wrapper .e-dlg-content {
                padding: 20px;
            }
          `}
        </style>
      </div>
    </div>
  );
}
export default ContentNavigationFunctional;
