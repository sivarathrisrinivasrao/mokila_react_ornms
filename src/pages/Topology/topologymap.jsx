
import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import routerIcon from "../../assets/img/city.png";
import camIcon from "../../assets/img/cloapdown.png";
import switchIcon from "../../assets/img/port2.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

const icons = {
  TR: L.icon({
    iconUrl: routerIcon,
    iconSize: [25, 25],
    iconAnchor: [25, 50],
    popupAnchor: [0, -45],
  }),
  CAM: L.icon({
    iconUrl: camIcon,
    iconSize: [25, 25],
    iconAnchor: [25, 50],
    popupAnchor: [0, -45],
  }),
  SWITCH: L.icon({
    iconUrl: switchIcon,
    iconSize: [25, 25],
    iconAnchor: [25, 50],
    popupAnchor: [0, -45],
  }),
};

const defaultIcon = new L.Icon.Default();

const deviceTypeToIconKey = {
  SWITCH: "SWITCH",
  RADIO: "TR",
  CAMERA: "CAM",
  DESKTOP:"CAM",
  PRINTER:"SWITCH"
};

const FitBounds = ({ markers }) => {
  const map = useMap();

  useEffect(() => {
    if (markers.length > 0) {
      const bounds = markers.map((m) => m.position);
      if (markers.length === 1) {
        map.setView(markers[0].position, 15);
      } else {
        map.fitBounds(bounds);
      }
    }
  }, [markers, map]);

  return null;
};

const MapComponent = ({ selectedNodeRef,textName }) => {
  let markers = [];
if (!selectedNodeRef?.current || !selectedNodeRef.current[0]) {
   if(textName){
 
    const data = textName.data;
    markers = [
      {
        id: data.nodeId,
        position: [
          parseFloat(data.latitude),
          parseFloat(data.longitude),
        ],
        popup: `${data.systemName} (${data.display})`,
        deviceType: data.deviceType?.toUpperCase() || "",
      },
    ];
    
  }else{
  markers = [
    {
      id: 0,
      position: [0, 0],
      popup: "(No Data)",
      deviceType: "",
    },
  ];
}
} else {
  const dataBlock = selectedNodeRef.current;

  markers = Object.keys(dataBlock)
    .filter((key) => !isNaN(key)) // only numeric keys
    .map((key) => {
      const item = dataBlock[key];
      const data = item.data;

      return {
        id: data.nodeId || Number(key),
        position: [
          parseFloat(data.latitude),
          parseFloat(data.longitude),
        ],
        popup: `${data.systemName} (${data.ip})`,
        deviceType: data.deviceType?.toUpperCase() || "",
      };
    })
    .filter(
      (m) => !isNaN(m.position[0]) && !isNaN(m.position[1])
    );
}


  console.log("Markers:", markers);

  return (
    <MapContainer
      center={[17.4375, 78.4567]}
      zoom={13}
      style={{ height: "792px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          position={marker.position}
          icon={icons[deviceTypeToIconKey[marker.deviceType]] || defaultIcon}
        >
          <Popup>{marker.popup}</Popup>
        </Marker>
      ))}
      <FitBounds markers={markers} />
    </MapContainer>
  );
};

export default MapComponent;
