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
import { Card, Badge, InputGroup, Button, Table } from 'react-bootstrap'
import { ArrowBigDown } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'

import { LOAD_APP_STATE } from '../../constants/taskConstants'

import TaskItemCard from './TaskItemCard'


export const TasklistCard = ({tasks, onMenuAction}) => {


    const dispatch = useDispatch()

   

    const [dataType, setDataType] = useState('')
    const [dataSource, setDataSource] = useState('')
    const [dataValue, setDataValue] = useState('')

    
    const selectTaskRequest = async (taskId) => {
        onMenuAction('view-task', taskId)
    }

   



    useEffect(() => {

       
        
    }, [])

  

 

    return (

        <div style={{margin:'2px', minHeight:'95vh', maxHeight:'95vh', overflow:'scroll', padding:'5px', paddingRight:'1px', marginRight:'1px'}}>
           
            {tasks && tasks.length > 0 && tasks.map((task) => (
                <TaskItemCard key={task._id} task={task} onMenuAction={onMenuAction}/>
            ))}
        </div>

    )
}


export default TasklistCard
