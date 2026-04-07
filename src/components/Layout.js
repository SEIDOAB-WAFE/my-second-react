import React from 'react'
import '../css/colors-fonts.css'
import '../css/layout.css'

export function Layout(props) {

  //use React.Children.map to add props to children of a component
  //use React.cloneElement to clone the child and add props to it
  //const nestedChildren = React.Children.map(props.children, child =>
      //React.cloneElement(child, {}));

  //Better
  const nestedChildren = React.Children.map(props.children, child =>
    React.isValidElement(child) ? React.cloneElement(child, {}) : child);

  const onMenuClick = (event) => {
    event.preventDefault();

    event.menuItemClicked = event.target.dataset.menu;
    if (props.onMenuClick) {
      props.onMenuClick(event);
    }
  }

  return (
    <div className="GridPage">
        <div className="GridItemMain">
          {nestedChildren}
        </div>
        <div className="GridItemSideBarLeft">
            <div className="MenuWrap">
                <a data-menu="home" className="ListItem" onClick={onMenuClick}>Home</a>
                <a data-menu="album" className="ListItem" onClick={onMenuClick}>Album</a>
                <a data-menu="cards" className="ListItem" onClick={onMenuClick}>Cards</a>
                <a data-menu="table" className="ListItem" onClick={onMenuClick}>Table</a>
                <a data-menu="layout" className="LastItem" onClick={onMenuClick}>Layout</a>
            </div>
        </div>
        <div className="GridItemHeader">My Application</div>
        <div className="GridItemFooter">(c) Martin</div>
    </div>
    )
}
