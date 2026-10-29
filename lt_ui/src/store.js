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


import { combineReducers } from 'redux'
import { configureStore } from '@reduxjs/toolkit';


import { tasklistReducer, taskdetailReducer, taskworkflowReducer } from './reducers/taskReducers'
import { projectlistReducer, projectdetailReducer } from './reducers/projectReducers'
import { agentlistReducer, agentdetailReducer } from './reducers/agentReducers'
import { currentflowReducer, flowStateReducer } from './reducers/flowReducers'

const reducer = combineReducers({

    tasklistR: tasklistReducer,
    taskdetailR: taskdetailReducer,
    taskworkflowR: taskworkflowReducer,
    projectlistR: projectlistReducer,
    projectdetailR: projectdetailReducer,

    agentlistR: agentlistReducer,
    agentdetailR: agentdetailReducer,

    currentflowR: currentflowReducer,
    flowStateR: flowStateReducer,

    
})


const store = configureStore({reducer:reducer});


export default store