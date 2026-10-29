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

    
    CREATE_AGENT,
    LOAD_AGENTLIST,
    CLEAR_AGENTLIST,
    AGENTLIST_FAIL,
    LOAD_AGENTDETAIL,
    CLEAR_AGENTDETAIL,
    AGENTDETAIL_FAIL,
    ADD_AGENT,

} from "../constants/agentConstants"
    

 export const agentlistReducer = (state = { agents : []}, action) => {

    switch(action.type){

        case LOAD_AGENTLIST:
            return { loading: false, agents: action.payload }

        case CLEAR_AGENTLIST:
            return { loading: false, agents: null }

        case CREATE_AGENT:
            return { loading: false, agents: [...state.agents, action.payload] }

        case AGENTLIST_FAIL:
            return { loading: false, agents: state.agents }

        default:
            return state
    }

}


export const agentdetailReducer = (state = { agent : null}, action) => {

    switch(action.type){

        case ADD_AGENT:
            return { loading: false, agent: action.payload }

        case LOAD_AGENTDETAIL:
            return { loading: false, agent: action.payload }

        case CLEAR_AGENTDETAIL:
            return { loading: false, agent: null }

        case AGENTDETAIL_FAIL:
            return { loading: false, agent: state.agent }

        default:
            return state
    }

}
