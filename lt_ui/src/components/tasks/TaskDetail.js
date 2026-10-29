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
import { Card, Badge, InputGroup, Button, Table, Row, Col, ListGroup } from 'react-bootstrap'
import { ArrowBigDown } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'

import JsonViewer from '../utils/JsonViewer'


import { SquareArrowOutUpRight } from 'lucide-react'

import ReplayView from '../replay/ReplayView'


export const TaskDetail = ({task_id}) => {


    const dispatch = useDispatch()

    const [selectView, setSelectView] = useState('io') //io, steps
    

    const [task, setTask] = useState({})


    const loadTaskDetail = async () => { 

        console.log("loadTaskDetail", task_id)

        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }

        const response = await axios.get(`/api/tasks/${task_id}`, config)
        console.log(response.data)
        //dispatch({type: LOAD_TASKDETAIL, payload: response.data})
       console.log("response.data", response.data.task)

        //setSelectedTaskId(task_id)
        setTask(response.data.task)
        
    }

    

    useEffect(() => {

       loadTaskDetail()
        
    }, [task_id])

  



    return (

       
         <div style={{margin:'1px', minHeight:'95vh', maxHeight:'95vh', overflow:'scroll', padding:'2px'}}>
         <Card> 

        <Card.Header>  
            
     {task && (
        <>
            <p className='h4' style={{color:'black'}}>{task.name}</p>
            {/* <p className='h5' >{task.status}</p> */}
        </>
     )}
      
        </Card.Header>

        <Card.Body>

            <ListGroup horizontal>
                <ListGroup.Item onClick={() => setSelectView('io')} active={selectView == 'io'} style={{paddingTop:'5px', paddingBottom:'5px'}}>Summary</ListGroup.Item>
                <ListGroup.Item onClick={() => setSelectView('replay')} active={selectView == 'replay'} style={{paddingTop:'5px', paddingBottom:'5px'}}>Replay</ListGroup.Item>
                <ListGroup.Item onClick={() => setSelectView('state')} active={selectView == 'state'} style={{paddingTop:'5px', paddingBottom:'5px'}}>State</ListGroup.Item>

                {/* <ListGroup.Item onClick={() => setSelectView('steps')} active={selectView == 'steps'} style={{paddingTop:'5px', paddingBottom:'5px'}}>Steps</ListGroup.Item> */}
                
                {/* <ListGroup.Item onClick={() => setSelectView('flow')} active={selectView == 'flow'} style={{paddingTop:'5px', paddingBottom:'5px'}}>Flow</ListGroup.Item> */}
                
            </ListGroup>

            <br />

            {selectView == 'io' && (
                <>
                 <p className='h4'>Inputs</p>
                 <JsonViewer data={task.inputs} />
          

            <hr />

            <p className='h4'>Outputs</p>

            <JsonViewer data={task.outputs} />

           
                
                </>
            )}



            {/* {selectView == 'steps' && (
                <>
                 <p className='h4'>Steps</p>
                 <JsonViewer data={task.run} />
                </>
            )} */}


            {selectView == 'state' && (
                <>
                 <p className='h4'>State</p>
                 <JsonViewer data={task.state} />
                </>
            )}


         

            {selectView == 'replay' && (
                <ReplayView task={task}/>
            )}
           

        


        </Card.Body>
        </Card>
         
         
         </div>

            
           

          
        
        
        

    )
}


export default TaskDetail
