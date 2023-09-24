// 1. rootApi
// 2. tree []
// 3. treeIdMap {}
// 4. activeTree Map
// 5. activeIndexTree Map
// 6. setTree ( tree: tree )
// 7. updateTreeIdMap( tree: this.tree )
// 8. insertTreeIdMap( item: basicTreeItem )
// 9. removeTreeIdMap ( item: basicTreeItem )
// 10. updateActiveTree()
// 11. collectActiveItems( tree: tree )
// 12. updateActiveIndexTreeItem( item: basicTreeItem, type: ActiveTreeComponents, isActive: boolean)
// 13. findItem ( id: treeItemId )
// 14. findItemByPath ( path: treeItemPath )
// 15. setItem ( id: treeItemId, item: basicTreeItem )
// 16. createItem ( itemPath: treeItemPath, item: basicTreeItem | treeItemSkeleton )
// 17. deleteItem ( id: treeItemId )
// 18. sortItem ( id: treeItemId )

// 1. None
// 2. Manually set FC generated tree in random places in integration tests ? FC arbs
// 3. FC generate activeTree
// 4. FC generate activeIndexTree
// 5. FC generated random level depth length boom bam items Tree
// 6. FC generated random level depth length boom bam items Tree
// 7. FC generated tree
// 8. 1 ) Set random depth tree 2 ) FC basicTreeItem
// 9. Same as #8 and gather ids's ( existing non-existing with our custom FC func (see FEState prop testing) )
// 10. Set random depth level tree FC
// 11. Same as #10
// 12. updateActiveIndexTreeItem ( item: FC.generated , FC generated ActiveTreeComps ( non existing as well ), isActive: Fc Bool )
// 13. findItem ( random tree id way )
// 14. Same as #13 but on itemPath-s
// 15. ( id: #13 way, item: #same old way)
// 16. FC generated Array<FC.basicTreeItem && FC.treeItemSkeleton>
// 17. # same old way
// 18. # same old way

// FC Tasks: activeTree, activeIndexTree, itemPath ( ex, non-ex ), ActiveTreeComps ( corrupted )

// INTEGRATION
// 1. Any flow from FEFilesApi
