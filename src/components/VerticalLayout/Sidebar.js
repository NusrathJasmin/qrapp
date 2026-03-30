import React from "react";
import SimpleBar from "simplebar-react";
import SidebarContent from "./SidebarContent";


export default function Sidebar(props) {
    return (
        <React.Fragment>
            <aside className="app-sidebar vertical-menu">
                <div data-simplebar className="h-100 app-sidebar-scroll">
                    {props.type !== "condensed" ? (
                        <SimpleBar style={{ maxHeight: "100%" }}>
                            <SidebarContent />
                        </SimpleBar>
                    ) : (
                        <SidebarContent />
                    )}
                </div>
            </aside>
        </React.Fragment>
    );
}




