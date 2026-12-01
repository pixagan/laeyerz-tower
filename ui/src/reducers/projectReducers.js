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

    
    CREATE_PROJECT,
    LOAD_PROJECTLIST,
    CLEAR_PROJECTLIST,
    PROJECTLIST_FAIL,
    LOAD_PROJECTDETAIL,
    CLEAR_PROJECTDETAIL,
    PROJECTDETAIL_FAIL,

} from "../constants/projectConstants"
    

 export const projectlistReducer = (state = { projects : []}, action) => {

    switch(action.type){

        case LOAD_PROJECTLIST:
            return { loading: false, projects: action.payload }

        case CLEAR_PROJECTLIST:
            return { loading: false, projects: null }

        case CREATE_PROJECT:
            return { loading: false, projects: [...state.projects, action.payload] }

        case PROJECTLIST_FAIL:
            return { loading: false, projects: state.projects }

        default:
            return state
    }

}


export const projectdetailReducer = (state = { project : null}, action) => {

    switch(action.type){

        case LOAD_PROJECTDETAIL:
            return { loading: false, project: action.payload }

        case CLEAR_PROJECTDETAIL:
            return { loading: false, project: null }

        case PROJECTDETAIL_FAIL:
            return { loading: false, project: state.project }

        default:
            return state
    }

}
