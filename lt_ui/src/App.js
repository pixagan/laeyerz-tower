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


import './App.css';

import React from 'react'


import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Header from './components/layout/Header'
import Footer from './components/layout/Footer'



import TaskScreen from './screens/TaskScreen'
import LandingScreen from './screens/LandingScreen'

import ProjectlistScreen from './screens/ProjectlistScreen'

import DashboardScreen from './screens/DashboardScreen'
import LLMControlPaneScreen from './screens/LLMControlPaneScreen'

import FlowScreen from './screens/FlowScreen'

import DocsScreen from './screens/DocsScreen'




const App = () => {


  return (

    <div className="app-flex-root">

      <Router>
        <Header />

        <main  style={{marginTop:'0px', paddingTop:'0px', flex: '1 0 auto', backgroundColor: '#e6e8e8'}}>

          <Routes>
               
            {/* <Route path='/' element={<LLMControlPaneScreen />} exact />  */}

            <Route path='/' element={<DashboardScreen />} exact /> 

            <Route path='/dashboard' element={<DashboardScreen />} exact /> 
            <Route path='/tasks' element={<TaskScreen />} exact /> 
            
            <Route path='/llmcontrolpane' element={<LLMControlPaneScreen />} exact /> 
            <Route path='/flows' element={<FlowScreen />} exact /> 
            
            <Route path='/projects' element={<ProjectlistScreen />} exact /> 
            
            <Route path='/docs' element={<DocsScreen />} exact /> 
            {/* <Route path='/landing' element={<LandingScreen />} exact />  */}

        
          
          </Routes>

        </main>

        <Footer />

      </Router>

    </div>

  );
}

export default App;



