export type DatasetManifest = {
  id: string;
  title: string;
  classes: string[];
  compressedFileName: string; // file name placed under /public/compressed/
  description?: string;
};

const datasets: DatasetManifest[] = [
  {
    id: 'dataset-rooftop-types',
    title: 'Rooftop Types',
    classes: ['Flat', 'Gable', 'Hip'],
    compressedFileName: 'dataset-RooftopTypes-20250508T024011Z-1-001.zip',
    description: 'Roof shape classification (Flat, Gable, Hip) used for rooftop detection experiments.'
  },
  {
    id: 'dataset-surface-types',
    title: 'Roof Surface Types',
    classes: ['concrete_cement', 'healthy_metal', 'incomplete', 'irregular_metal', 'other'],
    compressedFileName: 'Dataset2-20250508T022729Z-1-001.zip',
    description: 'Surface material labels used to evaluate material-level classification tasks.'
  },
  {
    id: 'dataset-aerial-scenes',
    title: 'Aerial Scene Categories',
    classes: [
      'Airport','BareLand','Beach','Center','Commercial','Desert','Farmland','Industrial','Meadow','MediumResidential',
      'Park','Playground','Pond','RailwayStation','River','School','SparseResidential','Square','Stadium','StorageTanks','Viaduct'
    ],
    compressedFileName: 'AID dataset-20250522T054958Z-1-002.zip',
    description: 'Aerial scene dataset with diverse land-use categories.'
  }
];

export default datasets;
