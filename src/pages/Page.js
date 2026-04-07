import React from 'react'
import { Layout } from '../components/Layout';
import { About } from '../components/About';
import { Images } from '../components/Images';

export function Page() {
  return (
    <Layout>
      <About/>
      <Images/>
    </Layout>
  )
}
