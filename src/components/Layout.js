import React from 'react'
import '../css/colors-fonts.css'
import '../css/layout.css'

export function Layout(props) {

  //use React.Children.map to add props to children of a component
  //use React.cloneElement to clone the child and add props to it
  const nestedChildren = React.Children.map(props.children, child =>
    React.cloneElement(child, {}));


  return (
    <div className="GridPage">
        <div className="GridItemMain">
          {nestedChildren}
        </div>
        <div className="GridItemSideBarLeft">
            <div className="MenuWrap">
                <a href="./about.html" className="ListItem">Home</a>
                <a href="./images.html" className="ListItem">Album</a>
                <a href="./cards.html" className="ListItem">Cards</a>
                <a href="./table.html" className="ListItem">Table</a>
                <a href="./layout.html" className="LastItem">Layout</a>
            </div>
        </div>
        <div className="GridItemHeader">My Application</div>
        <div className="GridItemFooter">(c) Martin</div>
    </div>
    )
}
