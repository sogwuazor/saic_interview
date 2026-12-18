import { Component, type JSX, type ReactNode, createRef } from 'react';
import Icon from '../../utils/icons.tsx';


export interface BaseModalProps {
  // Define any props that the BaseModal component might accept
  title: string;
  class?: string;
  options: {
    aria_label?: string;
    data?: any,
  };
  onClose: () => void;
  onSubmit?: (data) => void;
  element?: ReactNode | JSX.Element;
}

export interface BaseModalState {
  data: {};
}

export class BaseModal extends Component<BaseModalProps, BaseModalState> {
  state: BaseModalState = {
    data: {},
  };
  dialogRef = createRef<HTMLDialogElement>();

  constructor(props: BaseModalProps) {
    super(props);
  }

  public show() {
    this.dialogRef.current?.show();
  }

  public showModal() {
    this.dialogRef.current?.showModal();
  }

  public close() {
    this.dialogRef.current?.close();
  }

  private handleClose(e) {
    e.preventDefault();
    if (this.props.onClose) {
      this.props.onClose();
    }
    this.close();
  }

  handleSubmit(e) {
    e.preventDefault();
    if (this.props.onSubmit) {
      this.props.onSubmit(this.props.options.data);
    }
    this.close();
  }

  getModalBody(): ReactNode | JSX.Element {
    return (<>
      <p>Modal content goes here</p>
    </>);
  }

  render() {
    return (
      <>
        <dialog ref={this.dialogRef} aria-label={this.props.title} className={`base-modal ${this.props.class}`}>
          <div className="modal-header">
            <div className={'modal-title'}>{this.props.title}</div>
            <button className={"btn btnHClose"} onClick={this.handleClose.bind(this)}><Icon name="close" /></button>
          </div>
          <div className="modal-body">
            {this.getModalBody()}
          </div>
          <div className="modal-footer">
            <div className={"left"}></div>
            <div className={"right"}>
              <button className={"btn btn-close btn-secondary"} onClick={this.handleClose.bind(this)}>Close</button>
              {this.props.onSubmit && (
                <button className={"btn btn-primary"} onClick={this.handleSubmit.bind(this)}>Submit</button>
              )}
            </div>
          </div>
        </dialog>
      </>
    );
  }
}

// export default function BaseModalWrapper(props: BaseModalProps) {
//   return <BaseModal {...props} />;
// }