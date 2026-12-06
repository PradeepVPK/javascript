//
// This is only a SKELETON file for the 'Series' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class Series {
  constructor(series) {
    if(!series) throw new Error('series cannot be empty'); 
    this.seriesStr = series;
  }
// seriesStr = 91425;
// sliceLength= 2;
// op: 91, 14, 42, 25;
// op: 914, 142, 425;
  slices(sliceLength) {
    if(sliceLength > this.seriesStr.length) throw new Error('slice length cannot be greater than series length');
    if(!sliceLength)  throw new Error('slice length cannot be zero');
    if(sliceLength<0)  throw new Error('slice length cannot be negative');

    
    let output=[];
    for(let i=0;i<=this.seriesStr.length-sliceLength;i++){
      output.push(this.seriesStr.substring(i,i+sliceLength).split('').map(Number));
    }
    return output;
  }
}
