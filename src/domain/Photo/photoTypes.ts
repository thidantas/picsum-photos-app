export interface PhotoData {
  id?: string
  author?: string
  downloadUrl: string
}

export interface PhotoDataAPI {
  id: string // '0'
  author: string // 'Alejandro Escamilla'
  width: number // 5000
  height: number //3333
  url: string // 'https://unsplash.com/photos/yC-Yzbqy7PY'
  download_url: string //'https://picsum.photos/id/0/5000/3333'
}
