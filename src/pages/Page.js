import React from 'react'
import { Layout } from '../components/Layout';
import { About } from '../components/About';
import { Images } from '../components/Images';

export function Page() {

  const [selectedMenu, setSelectedMenu] = React.useState('home');

  const onMenuClick = (event) => {
    setSelectedMenu(event.menuItemClicked);}

    
    // let content = null;
    // if (selectedMenu === 'home') {
    //   content = <About onMenuClick={onMenuClick}/>;
    // } else if (selectedMenu === 'album') {
    //   content = <Images onMenuClick={onMenuClick}/>;
    // }
    
    return (
    <Layout onMenuClick={onMenuClick}>
      {selectedMenu === 'home' && <About onMenuClick={onMenuClick}/>}
      {selectedMenu === 'album' && <Images onMenuClick={onMenuClick}/>}
    </Layout>
  )
}
