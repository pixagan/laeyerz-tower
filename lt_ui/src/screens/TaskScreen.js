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


import React , {useEffect, useState, useCallback, act } from 'react'

import { Row, Col, Button, ListGroup, InputGroup, Card } from 'react-bootstrap'

import { useSelector, useDispatch } from 'react-redux'

import { CirclePlus } from 'lucide-react'


import TasklistCard from '../components/tasks/TasklistCard'

import TaskDetail from '../components/tasks/TaskDetail'

import axios from 'axios'

import { useParams } from 'react-router-dom'


export const TaskScreen = ({match, history}) => {

    
    const dispatch = useDispatch()


    const [viewMode, setViewMode] = useState('flow')
 
    const [flowTitle, setFlowTitle] = useState("Flow i")
    const [selectedTaskId, setSelectedTaskId] = useState(null)
    const [selectedTask, setSelectedTask] = useState(null)

    const [tasks, setTasks] = useState([])
 


    const loadTasklist = async () => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }

        const response = await axios.get(`/api/tasks`, config)
        console.log(response.data)
        setTasks(response.data.tasks)

       
        
      
    }



    const onMenuAction = (action, data) => {
        console.log("Menu action : ", action, data)

        switch(action){
            case 'view-task':
                setSelectedTaskId(data)
                setViewMode('view-task')
                //loadTaskDetail(data)
                

                break

            case 'new-task':
                setViewMode('new-task')
                break

          
            default:
                break
        }

    }
 

    useEffect(() => {
        
        loadTasklist()
    }, [])

   

    return(



        <div style={{padding:'2px', marginTop:'0px', height:'110vh'}}>


            <Row>
                <Col style={{maxWidth:"30vw", padding:'5px', paddingRight:'1px', margin:'2px', marginRight:'1px'}}>
                

                <div>
                    <TasklistCard tasks={tasks} onMenuAction={onMenuAction}/>
                </div>

                
                </Col>
                <Col style={{margin:'2px', marginLeft:'1px', paddingLeft:'1px', padding:'5px'}}>

                {viewMode == 'view-task' &&  (
                    <TaskDetail task_id={selectedTaskId} />
                )}

           
                
                </Col>

            </Row>

            

        </div>



    )


}

export default TaskScreen


