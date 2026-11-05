import {useCallback, useEffect, useId, useState} from 'react';
import Modal from "react-bootstrap/Modal";
import FormCheck from "react-bootstrap/FormCheck";
import {LocalStore, storeWordWrap} from "@/api/localStore";
import {Button, Col, Row} from "react-bootstrap";
import ReactCodeMirror, {type ViewUpdate} from "@uiw/react-codemirror";
import {html} from '@codemirror/lang-html'


interface ModalEditorProps {
    show: boolean;
    title: string,
    content: string,
    onClose: (content: string) => void,
    onCancel: () => void,
}

export default function ModalEditor({show, title, content, onClose, onCancel}: ModalEditorProps) {
    const [value, setValue] = useState(content || '');
    const [wordWrap, setWordWrap] = useState<boolean>(LocalStore.getItem<boolean>(storeWordWrap, false) ?? false);
    const id = useId();

    const changeHandler = useCallback((value: string, viewUpdate: ViewUpdate) => {
        console.log('changeHandler', value, viewUpdate);
        setValue(value ?? '');
    }, [])

    useEffect(() => {
        LocalStore.setItem(storeWordWrap, wordWrap);
    }, [wordWrap]);

    useEffect(() => {
        Promise.resolve().then(() => {
            setValue(content);
        })
    }, [content]);


    return (
        <Modal show={show} onClose={onCancel} size="xl" title={title}>
            <Modal.Header>{title}</Modal.Header>
            <Modal.Body>
                <ReactCodeMirror value={value} height="50vh" onChange={changeHandler} extensions={[html({})]}/>
            </Modal.Body>
            <Modal.Footer>
                <Row gap={3}>
                    <Col xs="auto">
                        <Button onClick={() => onClose(value)} variant="primary" size="sm">
                            Close / Apply Changes
                        </Button>
                    </Col>
                    <Col xs="auto">
                        <Button onClick={() => onCancel()} variant="outline-secondary" size="sm">Cancel</Button>
                    </Col>
                    <div className="col-auto">
                        <FormCheck type="checkbox" id={id} checked={wordWrap}
                                   onChange={(ev) => setWordWrap(ev.target.checked)} label="Word Wrap"/>
                    </div>
                </Row>
            </Modal.Footer>
        </Modal>
    )
};
