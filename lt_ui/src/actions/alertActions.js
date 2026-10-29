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

import {SET_ALERT, REMOVE_ALERT} from '../constants/alertConstants.js';
import { v4 as uuidv4 } from 'uuid';

export const setAlert = (msg, alertType, timeout=5000) => dispatch => {
    const id = uuidv4();
    dispatch({
        type: SET_ALERT,
        payload: { msg, alertType, id}
    });

    setTimeout(() => dispatch({ type: REMOVE_ALERT, payload: id}),timeout);

};