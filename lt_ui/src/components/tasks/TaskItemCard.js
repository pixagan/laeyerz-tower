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
import { Card, Badge, InputGroup, Button, Table, Row, Col } from 'react-bootstrap'
import { ArrowBigDown } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'

import { LOAD_APP_STATE } from '../../constants/taskConstants'
import { SquareArrowOutUpRight } from 'lucide-react'
import { FormatDateTime } from '../utils/FormatDatetime'


export const TaskItemCard = ({task, onMenuAction}) => {


    const dispatch = useDispatch()

    const [dataType, setDataType] = useState('')
    const [dataSource, setDataSource] = useState('')
    const [dataValue, setDataValue] = useState('')

    const selectTaskRequest = (taskId) => {
        console.log("Task ID: ", taskId)
        onMenuAction('view-task', taskId)
    }

    

    useEffect(() => {

       
        
    }, [])

  



    return (

       

            <Card> 

                <Card.Header>  
                    <Row>
                        
                        <Col xs={9}>
                        <p className='h4'>{task.name}</p>
                        <p className='h5' style={{color: task.status == 'Completed' ? 'green' : task.status == 'Pending' ? 'orange' : 'red'}}>{task.status}</p>
                        <p style={{fontWeight:'bold', color:'blue'}}><FormatDateTime iso={task.created_at} /></p>
                        </Col>
                        <Col>
                        <Badge bg="light" style={{backgroundColor:'white', color:'black', border:'1px solid black'}} onClick={()=>selectTaskRequest(task._id)}><SquareArrowOutUpRight /></Badge>
                        </Col>
                    </Row> 
                    
                   
                </Card.Header>
            </Card>
           

          
        
        
        

    )
}


export default TaskItemCard
