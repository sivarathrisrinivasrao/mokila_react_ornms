import React, { useState,useEffect, useRef } from "react";
import TreeList from "../Topology/treelist";
import MapLat from "../Topology/mapcomp";
import TransmitTab from '../Topology/topologygraph';
import '../ornms.css'
import LeftNavList from "../Navbar/leftnavpage";
import { useSelector } from 'react-redux';
import './../Topology/topology.css';
import TopoSvgViewer from "./toposvg";
import { text } from "d3";
import TopoSectionTable from "./toposectiontable";
import LineSvgViewer from "./topoLineSectsvg";
import StationNodeTableView from "./stationNodetableview";
import TrainView from "./topotrainview";
import YardView from "./yardview";
import YardTbsView from "./yardonetb";
import YardTbone from "./yardonetb";
import YardTbtwo from "./yardtwotb";
import TrainLineView from "./trainlineview";
import TrainLogs from "./trainlogs";
import StationSvg from "./stationsvg";
import MapComponent from "./topologymap";
import NodeTable from "./toponodetable";





const TopoPg = () => {

    const [textName, setTextName] = useState('');

    const isVisible = useSelector(state => state.visibility.isVisible);
      const selectedNodeRef = useRef(null);
    
    const handleNodeClick = (value) => {
         console.log('lplplp',value);
        setTextName(value);
        selectedNodeRef.current = value
    }
    const [nodeData, setNodeData] = useState([]);
    const [locationData, setLocationData] = useState([]);

    const [yardfaclData, setYardfaclData] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [isError, setIsError] = useState({ status: false, msg: "" });
const [trainView,setTrainView]= useState(false);
const [stationView,setStationView]= useState(true);
const [trainLabelDiply,setTrainLabelDiply] = useState(false);
const [trainId,setTrainId] = useState('');
// Add this at the top of your component, along with other state variables
const [facilityCoordinates, setFacilityCoordinates] = useState(null);


const getYardfaclData = async (url) => {
    setIsLoading(true);
    setIsError({ status: false, msg: "" });
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                'Authorization': `Basic ${btoa('admin:admin')}`
            }
        });
        const data = await response.json();
        if (response.ok) {
            setYardfaclData(data.nodes || []);
            setIsError({ status: false, msg: "" });
        } else {
            throw new Error("Data not found");
        }
    } catch (error) {
        setIsError({ status: true, msg: error.message });
    } finally {
        setIsLoading(false);
    }
};
 
useEffect(() => {
    if (!textName?.data) return;
  
    let url = "";
  
    if (textName.data.mode === "yard") {
      if (textName.text === "yard_1") {
        url = `api/v2/dashboard/filternodes?ar=${textName.text}&facilities=davisville_track&state=up&offset=1&limit=45&status=active&sort=productcode&by=desc`;
      } else {
        url = `api/v2/dashboard/filternodes?ar=${textName.data.parent}&facilities=${textName.data.display}&state=up&offset=1&limit=45&status=active&sort=productcode&by=desc`;
      }
  
      getYardfaclData(url);
    }
  }, [textName]);
  


    const renderSectComponent=(textName)=>{
        switch (textName.text) {
            case 'line1-sec1':
              return   <>   <TopoSvgViewer textName={textName}/>
                <TopoSectionTable  textName={textName}/> </>
                break;
            case 'line1-sec2':
                return  <>   <TopoSvgViewer textName={textName}/>
                         <TopoSectionTable  textName={textName}/> </>
                    break;
            case 'line4-sec1':
                return  <>   <TopoSvgViewer textName={textName}/>
                            <TopoSectionTable  textName={textName}/> </>
                    break;
            case 'line4-sec1':
                return  <>   <TopoSvgViewer textName={textName}/>
                            <TopoSectionTable  textName={textName}/> </>
                    break;
            default:
                // return <TopoSvgViewer textName={textName}/>
                return (
                    <>
                    {/* <MapLat/> */}
                    </>
                )
                break;
        }
    }

    const renderSectFacility=(textName)=>{
        switch (textName.data.mode) {
            case 'region':
              return  <> <MapComponent facilityLat={textName.data} facilityLong={textName.data} locationData={locationData}/> 
                           </> 
                break;
        case 'location':
               return  <> <MapComponent facilityLat={textName.data} facilityLong={textName.data} locationData={locationData}/> 
                            </> 
                break;
        case 'facility':
                    return (
                    <>
                    {/* <article className="topolypositon"> */}
                        {selectedNodeRef.current[0] && (
                            <MapComponent 
                                facilityLat={textName.data?.lat} 
                                facilityLong={textName.data?.long} 
                                selectedNodeRef={selectedNodeRef} 
                            />
                        )}
                        {/* </article> */}
                    </>
                ); 
            break;
            case 'Trains':
                return  <TrainView textName={textName}/>
                    break;
            case 'mainline':
                return  <TrainView textName={textName}/>
                    break;
            case 'yard':
                return  <>
                <TopoSvgViewer yardfaclData={yardfaclData} textName={textName}/>
                <YardTbone yardfaclData={yardfaclData} textName={textName} />
            <YardTbtwo textName={textName}/>
                </>
                    break;
            default:
                return null;
                break;
        }
    }

    const renderMapSection=(textName)=>{
        switch (textName.data.deviceType) {
            case 'Switch':
              return  <> <MapComponent textName={textName}/> 
                            <NodeTable  textName={textName}/>
                           </> 
                break;
                case 'Radio':
              return  <> <MapComponent textName={textName}/> 
                            <NodeTable  textName={textName}/>

                           </> 
                break;
                  case 'Camera':
              return  <> <MapComponent textName={textName}/> 
                            <NodeTable  textName={textName}/>

                           </> 
                break;
            case 'Desktop':
              return  <> <MapComponent textName={textName}/> 
                            <NodeTable  textName={textName}/>

                           </> 
                break;
                  case 'Printer':
              return  <> <MapComponent textName={textName}/> 
                            <NodeTable  textName={textName}/>

                           </> 
                break;
      
            default:
                return null;
                break;
        }
    }

     const getNodeLabel = (node) => {
    const mode = node.data?.mode;
  
    if (mode === "region" || mode === "location") {
      return node.data?.display || node.text || "Unknown";
    } else if (mode === "facility" ) {
      return `${node.text}`;
    } else {
      return node.data?.display || node.text || "Unknown";
    }
  };

   const getTabLabel = (textName) => {
     const mode = textName.data?.mode;
  
    if (mode === "region" || mode === "location") {
      return `Link View - ${textName.data.display}`;
    }else if(mode === "location"){
        return 'Link View - Line-1';
    } else if(mode === "facility"){
        return 'Area View';
    } 
    else if (
      mode === "AP" || 
      mode === "CAM" || 
      mode === "transcoder" || 
      mode === "encoder"
    ) {
      return textName.data?.systemname || "Unnamed Device";
    } else if (mode === 'global') {
      return "Link View"; 
    }else {
      return "Link View"; 
    }
  };



    const renderSectTrainView=(trainView)=>{
        if(trainView){
            return <>
                <TrainLineView trainId={trainId}/>
                <TrainLogs trainId={trainId}/>
            </>
        }
    }

    const handleTrainVwVisible=()=>{
        setTrainView(false);
        setStationView(true);
        setTrainLabelDiply(false);
    }

    const handleStationVwVisible=()=>{
        setTrainView(false);
        setStationView(true);
    }
    const handleTrainVwTab=()=>{
        setTrainView(true);
        setStationView(false);
    }

    return (
        <article className="display-f">
           
           <article className={isVisible ? 'leftsidebardisblock' :'leftsidebardisnone'}>
            <LeftNavList  className='leftsidebar'/>
            </article>
            <article className="container-fluid">
            <article className="row">
                <article className="col-sm-2 col-md-2 col-lg-2 col-xl-2 col-xxl-2">
                    <article className="border-allsd" style={{ height: '90vh', margin: '5px 5px 0 5px' }}>
                        <article className="row">
                            <article className="col-6">
                                <h1 className="topoheading">Topology</h1>
                            </article>
                            <article className="col-6" style={{ float: 'right' }}>
                                <article style={{ float: 'right' }}>
                                    <button className="refresh">Refresh</button>
                                </article>
                            </article>
                            <article className="row">
                                <article className="col-12">
                                    <span className="radioSelct">Radio Mode:</span>
                                    <select className="form-controlfirmm" value="select" style={{ width: "auto" }} aria-invalid="false">
                                        <option value="0" label="All">All</option>
                                        <option value="1" selected="selected" label="AP">AP</option>
                                        <option value="2" label="SU">SU</option>
                                    </select>
                                </article>
                            </article>
                        </article>
                        <hr className="hrll" />
                        <article className="systemcont">
                            {/* <article className="row" style={{ paddingBottom: '25px' }}>
                                <article className="col-5">
                                    <label htmlFor="">
                                        <input type="radio" />
                                    </label>
                                    <span className="radioSelct">System Name</span>
                                </article>
                                <article className="col-5">
                                    <label htmlFor="">
                                        <input type="radio" />
                                    </label>
                                    <span className="radioSelct">IP address</span>
                                </article>
                            </article> */}
                            <article className="row">
                                <article className="col-6">
                                    <input type="text" className="clearfix form-controltopo" placeholder="IP Address" />
                                </article>
                                <article className="col-6">
                                    <article style={{float:'right'}}>
                                    <button className="createbtn">Search</button>
                                </article>
                                </article>
                            </article>
                        </article>
                        <hr  className="hrll" style={{marginBottom:'0px'}}/>
                        <TreeList
                        getElementAtEvent={handleNodeClick}
                        nodeData={nodeData}
                        setNodeData={setNodeData}
                        locationData={locationData}
                        setLocationData={setLocationData}
                        selectedNodeRef={selectedNodeRef}
                        />
                    </article>
                </article>
                <article className="col-sm-10 col-md-10 col-lg-10 col-xl-10 col-xxl-10">
                    <article className="border-allsd" style={{ margin: '5px 0px 0 0px' }}>

                        <ul className="clearfix linklist border-b">
                            <li><button onClick={handleStationVwVisible}>{getTabLabel(textName)}</button></li>
                           {trainLabelDiply ?  <li><a onClick={handleTrainVwTab}>{trainId}</a><button onClick={handleTrainVwVisible}>x</button></li> : '' }
                        </ul>
                     {textName?.data?.mode === 'facility' || textName?.data?.mode === 'location' || textName?.data?.mode === 'region' ? ( <article className="row">
                            <article className="col-3">
                              {trainView === true ?(<h1 className="mapheading">Train View : {trainId}</h1>) : (<h1 className="mapheading">{getNodeLabel(textName)}</h1>)}  
                            </article>
                            {/* <article className="col-9">
                                <article style={{ float: 'right' }}>
                                    <span className="systmtopo" style={{ marginRight: '10px' }}> Region</span>
                                    <label className="float-right systmtopo">
                                        <input type="checkbox" className="inptcheck" id="checksysname" aria-checked="true" aria-invalid="false" />System Name
                                        <span className="" style={{ marginTop: '0', top: '10px' }}></span>
                                    </label>
                                </article>
                            </article> */}


                        </article>) : ''}   
                    
                        <hr className="topohr" />


             
                    </article>
                    <article className="topolypositon">

                        {stationView === true
                                ? (
                                    textName && textName.data &&
                                    (textName.data.mode === "region" ||
                                        textName.data.mode === "location" ||
                                        textName.data.mode === "facility" )
                                        ? renderSectFacility(textName)
                                        : renderSectComponent(textName)
                                    ) :''}


                                    {textName.data &&  textName.data.deviceType &&  renderMapSection(textName) }
                        {/* {textName?.data?.mode === 'stations' ? <> <MapComponent facilityLat={textName.data.lat} facilityLong={textName.data.long}/> </> : ''} */}
                                    {/* {locationData[0]?.nodes && locationData[0].nodes.length > 0 ? 
                                    <> <MapComponent facilityLat={textName.data} facilityLong={textName.data} locationData={locationData}/> </> : ''
                                     } */}
                               {trainView === true ?  renderSectTrainView(trainView) :''}
                               </article>
                </article>
                </article>

            </article>
        </article>
    )
}

export default TopoPg;