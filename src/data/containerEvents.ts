export type VesselInfo = {
  vessel_name: string;
  vessel_type: string;
  vessel_imo: string;
  voyage_number: string;
  imageUrl: string;
  destination: string;
  eta: string;
  status: string;
  speed: string;
  course: string;
  draught: string;
  lastReport: string;
  lastPort: string;
  atd: string;
  grossTonnage: string;
  deadweight: string;
  built: string;
  size: string;
  mmsi: string;
};

export type ContainerEvent = {
  id: string;
  container_tracking_id: string;
  event_date: string;
  event_time: string | null;
  event_datetime: string;
  location: string;
  port: string;
  country: string;
  terminal: string | null;
  event_type: string;
  event_description: string;
  vessel_name: string | null;
  voyage_number: string | null;
  event_sequence: number;
  is_estimated: boolean;
};

export const detailedContainerData: {
  container_number: string;
  bill_of_lading: string;
  carrier: string;
  current_position: [number, number];
  vessel_info: VesselInfo;
  events: ContainerEvent[];
} = {
  container_number: "MSBU5451885",
  bill_of_lading: "MEDUIX329112",
  carrier: "MSC",
  current_position: [9.330, -79.932], // Cristobal, Panama
  vessel_info: {
    vessel_name: "SPANACO ADVENTURE",
    vessel_type: "General Cargo Ship",
    vessel_imo: "9014078",
    voyage_number: "NX529A",
    imageUrl: "/vessel.jpg",
    destination: "Cape Canaveral, United States (USA)",
    eta: "Aug 17, 21:00 (in 10 days)",
    status: "Under way",
    speed: "12.2 kn",
    course: "240.6°",
    draught: "9 m (max 11.8)",
    lastReport: "Aug 07, 2025 22:38 UTC",
    lastPort: "Goteborg Anch., Sweden",
    atd: "Jul 31, 01:58 UTC (8 days ago)",
    grossTonnage: "29381",
    deadweight: "47029",
    built: "1994",
    size: "200 / 31m",
    mmsi: "636023909",
  },
  events: [
    {
      "id": "a50edb50-8dc8-4885-bc29-cbf2c6d0358a",
      "container_tracking_id": "9e8f0bef-b8be-46d3-88cb-9f30266dc782",
      "event_date": "2025-07-25",
      "event_time": null,
      "event_datetime": "2025-07-25T00:00:00.000Z",
      "location": "Sines, Pt",
      "port": "Sines",
      "country": "Pt",
      "terminal": null,
      "event_type": "Full Transshipment Loaded",
      "event_description": "Full Transshipment Loaded",
      "vessel_name": "SPANACO ADVENTURE",
      "voyage_number": null,
      "event_sequence": 1,
      "is_estimated": false,
    },
    {
      "id": "32672663-833e-4be8-876c-ac7d8066bc00",
      "container_tracking_id": "9e8f0bef-b8be-46d3-88cb-9f30266dc782",
      "event_date": "2025-07-20",
      "event_time": null,
      "event_datetime": "2025-07-20T00:00:00.000Z",
      "location": "Sines, Pt",
      "port": "Sines",
      "country": "Pt",
      "terminal": null,
      "event_type": "Full Transshipment Discharged",
      "event_description": "Full Transshipment Discharged",
      "vessel_name": "MSC NAIROBI X",
      "voyage_number": null,
      "event_sequence": 2,
      "is_estimated": false,
    },
    {
      "id": "85d88042-4064-4c41-b694-a7c81fee0cfa",
      "container_tracking_id": "9e8f0bef-b8be-46d3-88cb-9f30266dc782",
      "event_date": "2025-06-04",
      "event_time": null,
      "event_datetime": "2025-06-04T00:00:00.000Z",
      "location": "Nhava Sheva, In",
      "port": "Nhava Sheva",
      "country": "In",
      "terminal": null,
      "event_type": "Empty to Shipper",
      "event_description": "Empty to Shipper",
      "vessel_name": null,
      "voyage_number": null,
      "event_sequence": 3,
      "is_estimated": false,
    },
    {
      "id": "3a6f19bf-a379-4c5e-bbbe-916332757647",
      "container_tracking_id": "9e8f0bef-b8be-46d3-88cb-9f30266dc782",
      "event_date": "2025-06-06",
      "event_time": null,
      "event_datetime": "2025-06-06T00:00:00.000Z",
      "location": "Nhava Sheva, In",
      "port": "Nhava Sheva",
      "country": "In",
      "terminal": null,
      "event_type": "Export received at CY",
      "event_description": "Export received at CY",
      "vessel_name": null,
      "voyage_number": null,
      "event_sequence": 4,
      "is_estimated": false,
    },
    {
      "id": "e6c42a85-6211-49ae-a88e-21b57bb7e5cc",
      "container_tracking_id": "9e8f0bef-b8be-46d3-88cb-9f30266dc782",
      "event_date": "2025-06-10",
      "event_time": null,
      "event_datetime": "2025-06-10T00:00:00.000Z",
      "location": "Nhava Sheva, In",
      "port": "Nhava Sheva",
      "country": "In",
      "terminal": null,
      "event_type": "Export Loaded on Vessel",
      "event_description": "Export Loaded on Vessel",
      "vessel_name": "MSC NAIROBI X",
      "voyage_number": null,
      "event_sequence": 5,
      "is_estimated": false,
    }
  ] as ContainerEvent[],
};