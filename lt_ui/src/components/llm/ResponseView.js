// Copyright 2026 Pixagan Technologies
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import axios from 'axios'
import React , { useState, useEffect,} from 'react'
import { Card, Badge, InputGroup, Button, Table, Form, ListGroup, Row, Col } from 'react-bootstrap'
import { ArrowBigDown } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'
import { useRef } from 'react'

import { SendHorizontal, Check } from 'lucide-react'
import JsonViewer from '../contentview/JsonView'
import MarkdownView from '../contentview/MarkdownView'


export const ResponseView = ({llm_response}) => {


    const dispatch = useDispatch()

    const textareaRef = useRef(null)

    const [viewMode, setViewMode] = useState('text')

    const [responseValue, setResponseValue] = useState('LLM Response')
    
   
    

    useEffect(() => {

       
        
    }, [])

  

 

    return (

        <div style={{margin:'10px', backgroundColor:'white', padding:'10px'}}>

             <ListGroup horizontal>
                <ListGroup.Item action onClick={() => setViewMode('text')} style={{marginTop:'2px', marginBottom:'2px'}}>Text</ListGroup.Item>
                <ListGroup.Item action onClick={() => setViewMode('json')} style={{marginTop:'2px', marginBottom:'2px'}}>JSON</ListGroup.Item>
                <ListGroup.Item action onClick={() => setViewMode('markdown')} style={{marginTop:'2px', marginBottom:'2px'}}>Markdown</ListGroup.Item>
             </ListGroup>
    
            <br />

            {viewMode === 'text' && (
                <>
                <p style={{fontWeight:'bold'}}>{llm_response}</p>
                </>
            )}

            {viewMode === 'json' && (
                <JsonViewer data={llm_response} />
            )}

            {viewMode === 'markdown' && (
                <MarkdownView content={llm_response} />
            )}
          
              
            
        </div>

    )
}


export default ResponseView
