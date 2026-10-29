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
import { Card, Badge, InputGroup, Button, Table, Form, Row, Col } from 'react-bootstrap'
import { ArrowBigDown } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'

import { SendHorizontal } from 'lucide-react'

import { useRef } from 'react'


export const TextAreaExtend = ({placeholder, value, onChange}) => {


    const dispatch = useDispatch()

    const textareaRef = useRef(null)

    useEffect(() => {

        
    }, [])

    useEffect(() => {
        if (!textareaRef.current) return
        const el = textareaRef.current
        el.style.height = 'auto'
        el.style.height = `${el.scrollHeight}px`
      }, [value])


  

 

    return (

        <div>
            <Form.Control as="textarea" ref={textareaRef}  placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} style={{margin:'2px',backgroundColor:'#e6e8e8'}}/>
        </div>

    )
}


export default TextAreaExtend
