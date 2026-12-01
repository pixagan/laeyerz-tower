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

import {

    
    ADD_TASK,
    LOAD_TASKLIST,
    TASKLIST_FAIL,
    CLEAR_TASKLIST,
    LOAD_TASKDETAIL,
    TASKDETAIL_FAIL,
    CLEAR_TASKDETAIL,
    LOAD_TASKWORKFLOW,
    TASKWORKFLOW_FAIL,
    CLEAR_TASKWORKFLOW,

    ADD_TASK_CHAT,
    TASK_CHAT_FAIL,
    CLEAR_TASK_CHAT,
    LOAD_TASKCHATS,

} from "../constants/taskConstants"


 export const tasklistReducer = (state = { tasks : []}, action) => {

    switch(action.type){

        case LOAD_TASKLIST:
            return { loading: false, tasks: action.payload }

        case CLEAR_TASKLIST:
            return { loading: false, tasks: null }

        case ADD_TASK:
            return { loading: false, tasks: [...state.tasks, action.payload] }

        case TASKLIST_FAIL:
            return { loading: false, tasks: state.tasks }

        default:
            return state
    }

}


export const taskdetailReducer = (state = { task : null, task_response : null}, action) => {

    switch(action.type){

        case LOAD_TASKDETAIL:
            return { loading: false, task: action.payload.task, task_response: action.payload.task_response }

        case CLEAR_TASKDETAIL:
            return { loading: false, task: null, task_response: null }

        case TASKDETAIL_FAIL:
            return { loading: false, task: state.task, task_response: state.task_response }

        default:
            return state
    }

}


export const taskchatReducer = (state = { chats : []}, action) => {

    switch(action.type){

        case LOAD_TASKCHATS:
            return { loading: false, chats: action.payload }

        case ADD_TASK_CHAT:
            return { loading: false, chats: [...state.chats, action.payload] }

        case CLEAR_TASK_CHAT:
            return { loading: false, chats: [] }

        case TASK_CHAT_FAIL:
            return { loading: false, chats: state.chats }

        default:
            return state
    }

}



export const taskworkflowReducer = (state = { workflow : null}, action) => {

    switch(action.type){

        case LOAD_TASKWORKFLOW:
            return { loading: false, workflow: action.payload }

        case CLEAR_TASKWORKFLOW:
            return { loading: false, workflow: null }

        case TASKWORKFLOW_FAIL:
            return { loading: false, workflow: state.workflow }

        default:
            return state
    }
}