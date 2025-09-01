"use client"
import React from 'react'

const Modal = ({children, id, headerText}:{children:any, id:string, headerText:string}) => {
    
  return (
    <div className="modal fade" id={id} tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg">
        <div className="modal-content">
        {/* <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">{headerText}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div> */}
        <div className="modal-body">
            {children}
        </div>
        {/* <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" className="btn btn-primary">Save changes</button>
        </div> */}
        </div>
  </div>
</div>
  )
}

export default Modal
