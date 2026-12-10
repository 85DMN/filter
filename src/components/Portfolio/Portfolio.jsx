import React, {useState, useEffect} from 'react'
import Toolbar from '../Toolbar/Toolbar'
import ProjectList from '../ProjectList/ProjectList'


const Filters = ['All','Website','Flayers','Business Cards']


const photos = [{
  img: "/img/mon.jpg",
  category: "Business Cards"
}, {
  img: "/img/200.jpg",
  category: "Website"
}, {
  img: "/img/emi_haze.jpg",
  category: "Website"
}, {
  img: "/img/codystretch.jpg",
  category: "Website"
}, {
  img: "/img/Triangle_003.jpg",
  category: "Business Cards"
}, {
  img: "/img/place200x290.png",
  category: "Website"
}, {
  img: "/img/200.jpg",
  category: "Website"
}, {
  img: "/img/transmission.jpg",
  category: "Business Cards"
}, {
  img: "/img/place200x290_1.png",
  category: "Website"
}, {
  img: "/img/place200x290_2.png",
  category: "Flayers"
}, {
  img: "/img/the_ninetys_brand.jpg",
  category: "Website"
}, {
  img: "/img/dia.jpg",
  category: "Business Cards"
}, {
  img: "/img/Triangle_350x197.jpg",
  category: "Website"
}, {
  img: "/img/emi_haze.jpg",
  category: "Website"
}, {
  img: "/img/transmission.jpg",
  category: "Business Cards"
}, {
  img: "/img/Triangle_350x197_1.jpg",
  category: "Website"
}, {
  img: "/img/place200x290_3.png",
  category: "Flayers"
}]

function Portfolio(props) {
  const [projects, setPpojects] = useState(photos)
  const [selected, setSelected] = useState('All')
  const [filteredProjects, setFilteredProjects] = useState([])

  const onSelectFilter = (filter) => {
    setSelected(filter)
  };

  useEffect(()=> {
    if (selected == 'All'){
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter((p) => p.category === selected))
    }
  }, [selected,projects]);

  return (
    <div className="portfolio">
      <Toolbar
        filters = {Filters}
        selected = {selected}
        onSelectFilter={onSelectFilter}
      />
      <ProjectList project={filteredProjects}/>
    </div>
  )
}
export default Portfolio;