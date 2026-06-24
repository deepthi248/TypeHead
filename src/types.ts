export type result = {
  trackId: number;
  artistName: string;
  collectionName: string;
  trackName: string;
  primaryGenreName: string;
  artworkUrl100: string;
};

export type status ={
    status: 'idle' | 'searching' | 'success' | 'empty'
}