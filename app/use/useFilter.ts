export let filteredData: any = {}

export function clearFilteredData () {
    filteredData = {}
}

export function setFilteredData (val: object) {
    if (val) {
    filteredData = {...val}
    } else {
    clearFilteredData()
    }
}

export function getFilteredFields (field: any) {
      if (!field) {
        return []
      }
      let filter = filteredData
      for (let key of field.split('.')) {
        if (!filter) {
          break
        }
        filter = filter[key]
      }
      if (filter) {
        return filter.length
      }
      return 0
    }

export function getActive (val: number) {
    return {
    'active': val > 0,
    'white--text': val > 0,
    'primary-bg-color': val > 0
    }
}