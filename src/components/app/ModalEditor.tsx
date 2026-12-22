import {useCallback, useEffect, useState} from 'react';
import Modal from "react-bootstrap/Modal";
import {Button, Col, Row} from "react-bootstrap";
import {html} from '@codemirror/lang-html'
import {useTheme} from "@/hooks/theme/ThemeProvider.tsx";
import ReactCodeMirror, {type ViewUpdate} from "@uiw/react-codemirror";
import {githubDark, githubLight} from '@uiw/codemirror-theme-github'


interface ModalEditorProps {
    show: boolean;
    title: string,
    content: string,
    onClose: (content: string) => void,
    onCancel: () => void,
}

export default function ModalEditor({show, title, content, onClose, onCancel}: ModalEditorProps) {
    const theme = useTheme();
    const [value, setValue] = useState(content || '');

    const changeHandler = useCallback((value: string, viewUpdate: ViewUpdate) => {
        console.log('changeHandler', value, viewUpdate);
        setValue(value ?? '');
    }, [])

    useEffect(() => {
        Promise.resolve().then(() => {
            setValue(content);
        })
    }, [content]);


    return (
        <Modal show={show} onClose={onCancel} size="xl" title={title}>
            <Modal.Header>{title}</Modal.Header>
            <Modal.Body>
                <ReactCodeMirror value={value} height="50vh" onChange={changeHandler}
                                 theme={theme === 'dark' ? githubDark : githubLight}
                                 extensions={[html({})]}/>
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
                </Row>
            </Modal.Footer>
        </Modal>
    )
};
