import { siteContent } from './siteContent';

export type CafeLocation = {
  id: string;
  area: string;
  name: string;
  address: string;
  mapsUrl: string;
  embedUrl: string;
};
export const locations: CafeLocation[] = [
  {
    id: 'ridley-road',
    area: 'DALSTON',
    name: 'Ridley Road',
    address: siteContent.address.full,
    mapsUrl: siteContent.address.mapsUrl,
    embedUrl: 'https://www.google.com/maps?q=69%20Ridley%20Road%2C%20London%20E8%202NP&output=embed',
  },
  {
    id: 'st-giles',
    area: 'CENTRAL LONDON',
    name: 'St Giles',
    address: 'St Giles in the Fields Church, 60 St Giles High St, London WC2H 8LG, United Kingdom',
    mapsUrl: 'https://maps.app.goo.gl/taDHxYSRs8XnTaHF6?g_st=ic',
    embedUrl: 'https://www.google.com/maps?q=St%20Giles%20in%20the%20Fields%20Church%2C%2060%20St%20Giles%20High%20St%2C%20London%20WC2H%208LG&output=embed',
  },
];
