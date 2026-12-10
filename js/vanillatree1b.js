


//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
//DEMO
//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$



//=================================================================
// data en dur — sous-dict oGraf (Run_NLPCombos_0), fichier <doc>.pdf.nlpkgraf.json
// source : MyTextAnalyst/_doc_tests/Martin_Luther_King.pdf.nlpkgraf.json — clés retenues (2 communautés sur 8), valeurs au caractère près :
// ["communities_lv", "communities_lst_lv"]
//=================================================================

	var MLK_GRAF = {
		"communities_lv": [["alleghenys de pennsylvanie", "cloche liberté", "collines du new hampshire", "douce terre de liberté", "grande nation", "mon pays", "montagnes de l'état de new-york", "montagnes rocheuses du colorado", "nouveau sens", "paroles", "pèlerins", "pères", "terre"], ["amérique", "architectes de la république", "ardeur", "cheque", "cheque en bois", "citoyens de couleur", "coffres de la chance", "constitution", "droits de citoyen", "droits inaliénables", "déclaration d'indépendance", "obligation sacrée", "peuple noir", "promesse", "provisions insuffisantes", "quête du bonheur", "richesses de la liberté", "sécurité de la justice"]],
		"communities_lst_lv": [["cloche liberté", 13], ["amérique", 18]]
	};



//=================================================================
//_vTree_demo0
//=================================================================

	//_vTree_demo0({}) ;

	function _vTree_demo0(params) 
	{
		
		var div_info = document.getElementById("div_info");

		function showInfo(id, node) {
			div_info.textContent = "sélection : " + node.label + "  (id " + id + ")";
		}

		// 1 - arbre de la démo d'origine
		var tree_demo = [
			{ label: "Label A", id: "a", opened: true, children: [
				{ label: "Label A.A", id: "a.a", opened: true, selected: true, children: [
					{ label: "Label A.A.A" },
					{ label: "Label A.A.B" }
				]}
			]},
			{ label: "Label B", id: "b", children: [
				{ label: "Label B.A" }
			]}
		];

		var oVT_demo = _vanillaTree0({
			div_tgt: document.getElementById("div_tree_demo"),
			tree_data: tree_demo,
			opt: { on_select: showInfo }
		});
		
			window.oVT_demo = oVT_demo ; 

		// 2 - arbre MLK
		/*
			var tree_mlk = _dataProcess_mlkTree({ oGraf: MLK_GRAF });

			var oVT_mlk = _vanillaTree0({
				div_tgt: document.getElementById("div_tree_mlk"),
				tree_data: tree_mlk,
				opt: { on_select: showInfo }
			});
		*/


		//window.oVT_mlk = oVT_mlk;
	
	
	}

	//document.addEventListener("DOMContentLoaded", _init_page);




//=================================================================
// data process MLK → arborescence imbriquée (format _vanillaTree0)
//   params = {oGraf}   retour = [ {label: "communauté (nb)", opened, children: [ {label: nœud} ]} ]
//=================================================================

	function _dataProcess_mlkTree(params) {
		var oGraf = params.oGraf;
		var com_lst = oGraf.communities_lv;
		var com_lbl = oGraf.communities_lst_lv;

		var tree_data = [];
		com_lbl.forEach(function (lbl, i) {
			var com_label = lbl[0] + " (" + lbl[1] + ")";

			var children = [];
			com_lst[i].forEach(function (node) {
				children.push({ label: node });
			});

			var is_opened = false;
			if (i === 0) {
				is_opened = true;
			}

			tree_data.push({ label: com_label, opened: is_opened, children: children });
		});

		return tree_data;
	}




//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$


	(function (root, factory) {
		if (typeof define == 'function' && define.amd) {
			define( factory );
		} else {
			root.VanillaTree = factory();
		}
	}(this, function () {
		"use strict";
		// Look at the Balalaika https://github.com/finom/balalaika
		var $=function(n,e,k,h,p,m,l,b,d,g,f,c){c=function(a,b){return new c.i(a,b)};c.i=function(a,d){k.push.apply(this,a?a.nodeType||a==n?[a]:""+a===a?/</.test(a)?((b=e.createElement(d||"q")).innerHTML=a,b.children):(d&&c(d)[0]||e).querySelectorAll(a):/f/.test(typeof a)?/c/.test(e.readyState)?a():c(e).on("DOMContentLoaded",a):a:k)};c.i[f="prototype"]=(c.extend=function(a){g=arguments;for(b=1;b<g.length;b++)if(f=g[b])for(d in f)a[d]=f[d];return a})(c.fn=c[f]=k,{on:function(a,d){a=a.split(h);this.map(function(c){(h[b=a[0]+(c.b$=c.b$||++p)]=h[b]||[]).push([d,a[1]]);c["add"+m](a[0],d)});return this},off:function(a,c){a=a.split(h);f="remove"+m;this.map(function(e){if(b=(g=h[a[0]+e.b$])&&g.length)for(;d=g[--b];)c&&c!=d[0]||a[1]&&a[1]!=d[1]||(e[f](a[0],d[0]),g.splice(b,1));else!a[1]&&e[f](a[0],c)});return this},is:function(a){d=(b=this[0])&&(b.matches||b["webkit"+l]||b["moz"+l]||b["ms"+l]);return!!d&&d.call(b,a)}});return c}(window,document,[],/\.(.+)/,0,"EventListener","MatchesSelector");
				
				var create = function( tagName, props ) {
						return $.extend( document.createElement( tagName ), props );
					},
					Tree = function( s, options ) {
						var _this = this,
							container = _this.container = $( s )[ 0 ],
							tree = _this.tree = container.appendChild( create( 'ul', {
								className: 'vtree'
							}) );
						
						_this.placeholder = options && options.placeholder;
						_this._placeholder();
						_this.leafs = {};
						tree.addEventListener( 'click', function( evt ) {
							if( $( evt.target ).is( '.vtree-leaf-label' ) ) {
								_this.select( evt.target.parentNode.getAttribute('data-vtree-id') );
							} else if( $( evt.target ).is( '.vtree-toggle' ) ) {
								_this.toggle( evt.target.parentNode.getAttribute('data-vtree-id') );
							}
						});
						
						if( options && options.contextmenu ) {
							tree.addEventListener( 'contextmenu', function( evt ) {
								var menu;
								$( '.vtree-contextmenu' ).forEach( function( menu ) {
									menu.parentNode.removeChild( menu );
								});
								if( $( evt.target ).is( '.vtree-leaf-label' ) ) {
									evt.preventDefault();
									evt.stopPropagation();
									menu = create( 'menu', {
										className: 'vtree-contextmenu'
									});
									
									$.extend( menu.style, {
										top: evt.offsetY,
										left: evt.offsetX + 18,
										display: 'block'
									});
									
									options.contextmenu.forEach( function( item ) {
										menu.appendChild( create( 'li', {
											className: 'vtree-contextmenu-item',
											innerHTML: item.label
										}) ).addEventListener( 'click', item.action.bind( item, evt.target.parentNode.getAttribute('data-vtree-id') ) );
									});
									
									evt.target.parentNode.appendChild( menu );
								}
							});
							
							document.addEventListener( 'click', function( evt ) {
								$( '.vtree-contextmenu' ).forEach( function( menu ) {
									menu.parentNode.removeChild( menu );
								});
							});
						}
					};
				
				Tree.prototype = {
					constructor: Tree,
					_dispatch: function( name, id ) {
						var event;
						try {
							event = new CustomEvent( 'vtree-' + name, {
								bubbles: true,
								cancelable: true,
								detail: {
									id: id
								}
							});
						} catch(e) {
							event = document.createEvent( 'CustomEvent' );
							event.initCustomEvent( 'vtree-' + name, true, true, { id: id });
						}
						( this.getLeaf( id, true ) || this.tree )
							.dispatchEvent( event );
						return this;
					},
					_placeholder: function() {
						var p;
						if( !this.tree.children.length && this.placeholder ) {
							this.tree.innerHTML = '<li class="vtree-placeholder">' + this.placeholder + '</li>'
						} else if( p = this.tree.querySelector( '.vtree-placeholder' ) ) {
							this.tree.removeChild( p );
						}
						return this;
					},
					getLeaf: function( id, notThrow ) {
						var leaf = $( '[data-vtree-id="' + id + '"]', this.tree )[ 0 ];
						if( !notThrow && !leaf ) throw Error( 'No VanillaTree leaf with id "' + id + '"' )
						return leaf;
					},
					getChildList: function( id ) {
						var list,
							parent;
						if( id ) {
							parent = this.getLeaf( id );
							if( !( list = $( 'ul', parent )[ 0 ] ) ) {
								list = parent.appendChild( create( 'ul', {
									className: 'vtree-subtree'
								}) );
							}
						} else {
							list = this.tree;
						}

						return list;
					},
					add: function( options ) {
						var id,
							leaf = create( 'li', {
								className: 'vtree-leaf'
							}),
							parentList = this.getChildList( options.parent );
						
						leaf.setAttribute( 'data-vtree-id', id = options.id || Math.random() );
						
						leaf.appendChild( create( 'span', {
							className: 'vtree-toggle'
						}) );
						
						leaf.appendChild( create( 'a', {
							className: 'vtree-leaf-label',
							innerHTML: options.label
						}) );
									
						parentList.appendChild( leaf );
						
						if( parentList !== this.tree ) {
							parentList.parentNode.classList.add( 'vtree-has-children' );
						}
						
						this.leafs[ id ] = options;
						
						if( !options.opened ) {
							this.close( id );
						}
						
						if( options.selected ) {
							this.select( id );
						}
						
						return this._placeholder()._dispatch( 'add', id );
					},
					move: function( id, parentId ) {
						var leaf = this.getLeaf( id ),
							oldParent = leaf.parentNode,
							newParent = this.getLeaf( parentId, true );
							
						if( newParent ) {
							newParent.classList.add( 'vtree-has-children' );
						}
						
						this.getChildList( parentId ).appendChild( leaf );
						oldParent.parentNode.classList.toggle( 'vtree-has-children', !!oldParent.children.length );
						
						return this._dispatch( 'move', id );
					},
					remove: function( id ) {
						var leaf = this.getLeaf( id ),
							oldParent = leaf.parentNode;
						oldParent.removeChild( leaf );
						oldParent.parentNode.classList.toggle( 'vtree-has-children', !!oldParent.children.length );
						
						return this._placeholder()._dispatch( 'remove', id );
					},
					open: function( id ) {
						this.getLeaf( id ).classList.remove( 'closed' );
						return this._dispatch( 'open', id );
					},
					close: function( id ) {
						this.getLeaf( id ).classList.add( 'closed' );
						return this._dispatch( 'close', id );
					},
					toggle: function( id ) {
						return this[ this.getLeaf( id ).classList.contains( 'closed' ) ? 'open' : 'close' ]( id );
					},
					select: function( id ) {
						var leaf = this.getLeaf( id );
						
						if( !leaf.classList.contains( 'vtree-selected' ) ) {
							$( 'li.vtree-leaf', this.tree ).forEach( function( leaf ) {
								leaf.classList.remove( 'vtree-selected' );
							});
							
							leaf.classList.add( 'vtree-selected' );
							this._dispatch( 'select', id );
						}
						
						return this;
					}
				};
				
				return Tree;
				// Look at the Balalaika https://github.com/finom/balalaika
			
			
	}));




//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
//fct specifiques vanillatree
//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$


//=================================================================
// WRAPPER _vanillaTree0 — composant VanillaTree (non modifié) piloté par une arborescence imbriquée
//
//   params   = {div_tgt, tree_data, opt}
//   node     = {"label": "...", "id": "...", "opened": true, "selected": false, "children": [node, node]}
//              seul label est obligatoire ; id absent → généré (id du parent + "." + rang)
//   opt      = {on_select, on_open, on_close, contextmenu, placeholder}   (facultatif)
//              on_xxx(id, node) ; contextmenu = [{label, action(id)}] (format de la lib)
//   css      = VT_CSS injecté dans le div, préfixé par l'id du div (créé si absent) → plusieurs arbres par page
//   retour   = {tree, div_tgt, nodes_dic}   nodes_dic = {id: node}
//=================================================================
/*  appel (vanilla_tree1.html) :

    var tree_data = [
      { label: "Label A", id: "a", opened: true, children: [
          { label: "Label A.A", id: "a.a", opened: true, selected: true, children: [
              { label: "Label A.A.A" },
              { label: "Label A.A.B" }
          ]}
      ]},
      { label: "Label B", id: "b", children: [
          { label: "Label B.A" }
      ]}
    ];

    var oVT_demo = _vanillaTree0({
      div_tgt: document.getElementById("div_tree_demo"),
      tree_data: tree_data,
      opt: { on_select: function (id, node) { console.log(id, node.label); } }
    });
*/
var VT_CSS = [
  "#ROOT .vtree ul.vtree-subtree, #ROOT .vtree li.vtree-leaf { margin: 0; padding: 0; list-style-type: none; position: relative; }",
  "#ROOT .vtree li.vtree-leaf { background-position: -90px 0; background-repeat: repeat-y; min-height: 18px; line-height: 18px; }",
  "#ROOT .vtree li.vtree-leaf::before { content: ''; width: 18px; height: 18px; position: absolute; background-position: -36px 0; }",
  "#ROOT .vtree li.vtree-leaf li.vtree-leaf { margin-left: 18px; }",
  "#ROOT .vtree li.vtree-leaf:last-child { background-image: none; }",
  "#ROOT .vtree li.vtree-leaf.closed ul.vtree-subtree { display: none; }",
  "#ROOT .vtree li.vtree-leaf.vtree-has-children > span.vtree-toggle { display: block; width: 18px; height: 18px; background-position: -72px 0; position: absolute; left: 0; top: 0; }",
  "#ROOT .vtree li.vtree-leaf.vtree-has-children.closed > span.vtree-toggle { background-position: -54px 0; }",
  "#ROOT .vtree a.vtree-leaf-label { line-height: 18px; display: inline-block; vertical-align: top; cursor: pointer; max-width: 100%; margin-left: 18px; padding: 0 2px; }",
  "#ROOT .vtree li.vtree-leaf a.vtree-leaf-label:hover { background-color: #e7f4f9; outline: 1px solid #d8f0fa; }",
  "#ROOT .vtree li.vtree-leaf.vtree-selected > a.vtree-leaf-label { background-color: #beebff; outline: 1px solid #99defd; }",
  "#ROOT .vtree-contextmenu { position: absolute; z-index: 9999999; border: solid 1px #ccc; background: #eee; padding: 0px; margin: 0px; display: none; }",
  "#ROOT .vtree-contextmenu li { list-style: none; padding: 1px 5px; margin: 0px; color: #333; line-height: 20px; height: 20px; cursor: default; }",
  "#ROOT .vtree-contextmenu li:hover { color: #fff; background-color: #3399ff; }",
  "#ROOT .vtree li.vtree-leaf, #ROOT .vtree li.vtree-leaf::before, #ROOT .vtree li.vtree-leaf.vtree-has-children > span.vtree-toggle { background-image: url(data:image/png;base64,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); }"
].join("\n");

var VT_NB = 0;

function _vanillaTree0(params) {
  var div_tgt = params.div_tgt;
  var tree_data = params.tree_data;

  var opt = {};
  if (params.opt) {
    opt = params.opt;
  }

  // 1 - id du div (préfixe css) : créé si absent
  if (!div_tgt.id) {
    VT_NB = VT_NB + 1;
    div_tgt.id = "vtree_" + VT_NB;
  }

  // 2 - css préfixée injectée dans le div + conteneur de l'arbre
  var css_str = VT_CSS.split("#ROOT").join("#" + div_tgt.id);
  div_tgt.innerHTML = "<style>" + css_str + "</style><div class='vt-container'></div>";
  var container = div_tgt.querySelector(".vt-container");

  // 3 - arbre VanillaTree
  var tree_opt = {};
  if (opt.contextmenu) {
    tree_opt.contextmenu = opt.contextmenu;
  }
  if (opt.placeholder) {
    tree_opt.placeholder = opt.placeholder;
  }
  var tree = new VanillaTree(container, tree_opt);

  // 4 - parcours de l'arborescence imbriquée : parent ajouté avant ses enfants
  var nodes_dic = {};

  function addNodes(nodes_lst, parent_id) {
    nodes_lst.forEach(function (node, i) {
      var node_id = node.id;
      if (!node_id) {
        var id_pref = "n";
        if (parent_id) {
          id_pref = parent_id;
        }
        node_id = id_pref + "." + i;
      }

      var leaf_opt = { label: node.label, id: node_id };
      if (parent_id) {
        leaf_opt.parent = parent_id;
      }
      if (node.opened) {
        leaf_opt.opened = true;
      }

      tree.add(leaf_opt);
      nodes_dic[node_id] = node;

      if (node.children) {
        addNodes(node.children, node_id);
      }
    });
  }

  addNodes(tree_data, null);

  // 5 - sélection initiale (après construction, une fois tous les nœuds présents)
  Object.keys(nodes_dic).forEach(function (node_id) {
    if (nodes_dic[node_id].selected) {
      tree.select(node_id);
    }
  });

  // 6 - évènements → callbacks
  container.addEventListener("vtree-select", function (evt) {
    if (opt.on_select) {
      opt.on_select(evt.detail.id, nodes_dic[evt.detail.id]);
    }
  });
  container.addEventListener("vtree-open", function (evt) {
    if (opt.on_open) {
      opt.on_open(evt.detail.id, nodes_dic[evt.detail.id]);
    }
  });
  container.addEventListener("vtree-close", function (evt) {
    if (opt.on_close) {
      opt.on_close(evt.detail.id, nodes_dic[evt.detail.id]);
    }
  });

  return { tree: tree, div_tgt: div_tgt, nodes_dic: nodes_dic };
}

//=================================================================
// WRAPPER _vanillaTree0b — multi-sélection avec limite, au-dessus de _vanillaTree0 (composant non modifié)
//
//   params   = {div_tgt, tree_data, opt, max_sel, is_selectable, pre_sel, mark_prefix, mark_style, default_tag, on_change, on_refused}
//     div_tgt       : élément DOM (comme _vanillaTree0)
//     tree_data     : arborescence imbriquée au format _vanillaTree0 ({label, id, opened, children})
//     opt           : options passées telles quelles à _vanillaTree0 (contextmenu, placeholder…) — on_select est géré ici
//     max_sel       : nb max de nœuds sélectionnés (0 = illimité)
//     is_selectable : function (node) → true / false (défaut : les feuilles) ; non sélectionnable → clic = déplier / replier
//     pre_sel       : [{id, tag}] nœuds pré-cochés (ex. tag "cv")
//     mark_prefix   : préfixe du libellé sélectionné (défaut "✓ ")
//     mark_style    : {tag: {propriété css: valeur}} style du libellé sélectionné selon son tag (clé "default" obligatoire)
//     default_tag   : tag appliqué à un clic utilisateur (défaut "default")
//     on_change     : function ({action: "add" | "remove", id, node, tag, sel})
//     on_refused    : function ({reason: "max", id, node, sel})
//
//   retour   = {_status, oVT, tree, nodes_dic, sel, select, unselect, clear, open_path, is_selected}
//     sel                    : [{id, node, tag}] (ordre de sélection)
//     select({id, tag})      : coche par code (respecte max_sel) → {_status}
//     unselect({id})         : décoche → {_status}
//     clear({})              : tout décocher
//     open_path({id})        : déplie les ancêtres d'un nœud
//     is_selected({id})      : true / false
//=================================================================
/*  appel :

    var oVTS = _vanillaTree0b({
      div_tgt: document.getElementById("div_tree_demo"),
      tree_data: tree_data,
      max_sel: 3,
      pre_sel: [{ id: "a.a", tag: "cv" }],
      mark_style: {
        "default": { background: "#FFE9CC", color: "#B85C00", fontWeight: "700", fontSize: "15px", borderRadius: "10px", padding: "0 6px" },
        "cv":      { background: "#DCE6FA", color: "#0758F5", fontWeight: "700", fontSize: "15px", borderRadius: "10px", padding: "0 6px" }
      },
      on_change: function (res) { console.log(res.action, res.id, res.sel.length); },
      on_refused: function (res) { console.log("refusé", res.reason); }
    });
*/
/*  appel MentorMatch (MentorMatch_algo_0b.html) — arbre des hard skills, Emma Laurent pré-cochée, 3 max :
    prérequis : _jsLib_MentorMatch_0.js chargé (SKILLS_TREE_DEF, POC_DATA01, MENTEE_DEFAULT) + un div "div_tree_hard"

    var REFS = buildSkillsRefs({ data: POC_DATA01, treeDef: SKILLS_TREE_DEF });
    var dp = _dataProcess_RechercheMentor({ refs: REFS });        // dp.hardTree = Pôle → Domaine → Skill au format _vanillaTree0, nœuds avec .selectable

    // skills du CV → ids de l'arbre (index dp.idByKey : "hard|skill|<nom>" → id)
    var pre_sel = [];
    MENTEE_DEFAULT.hardSkills.forEach(function (name) {
      var node_id = dp.idByKey["hard|skill|" + name];
      if (node_id !== undefined) {
        pre_sel.push({ id: node_id, tag: "cv" });
      }
    });

    var oVTS_hard = _vanillaTree0b({
      div_tgt: document.getElementById("div_tree_hard"),
      tree_data: dp.hardTree,
      max_sel: 3,
      is_selectable: function (node) { return node.selectable; },     // domaines + skills ; pôles et racine = déplier
      pre_sel: pre_sel,
      mark_style: {
        "cv":      { background: "#DCE6FA", color: "#0758F5", fontWeight: "700", fontSize: "15px", borderRadius: "10px", padding: "0 6px" },
        "default": { background: "#FFE9CC", color: "#B85C00", fontWeight: "700", fontSize: "15px", borderRadius: "10px", padding: "0 6px" }
      },
      default_tag: "ajout",
      on_change: function (res) { console.log(res.action, res.node.name, res.node.level, res.tag, res.sel.length); },
      on_refused: function (res) { console.log("Limite atteinte : 3 hard skills maximum"); }
    });

    // sélection courante → noms : oVTS_hard.sel.forEach(function (d) { console.log(d.node.name, d.tag); });
*/

function _vanillaTree0b(params) {
  var div_tgt = params.div_tgt;
  var tree_data = params.tree_data;
  var opt = params.opt || {};
  var max_sel = params.max_sel || 0;
  var pre_sel = params.pre_sel || [];
  var mark_prefix = params.mark_prefix || "✓ ";
  var default_tag = params.default_tag || "default";
  var on_change = params.on_change || null;
  var on_refused = params.on_refused || null;

  var mark_style = params.mark_style || {};
  if (!mark_style["default"]) {
    mark_style["default"] = { background: "#DCE6FA", color: "#0758F5", fontWeight: "700", borderRadius: "10px", padding: "0 6px" };
  }

  var is_selectable = params.is_selectable || function (node) {
    var has_children = false;
    if (node.children && node.children.length > 0) {
      has_children = true;
    }
    return !has_children;
  };

  var sel = [];
  var oVT = null;

  // --- marquage d'un libellé (on / off)
  function markLeaf(p) {
    var leaf = oVT.tree.getLeaf(p.id, true);
    if (!leaf) {
      return;
    }
    var label = leaf.querySelector("a.vtree-leaf-label");
    var node = oVT.nodes_dic[p.id];
    if (p.on) {
      var style = mark_style[p.tag];
      if (!style) {
        style = mark_style["default"];
      }
      label.innerHTML = mark_prefix + node.label;
      Object.keys(style).forEach(function (k) {
        label.style[k] = style[k];
      });
    }
    if (!p.on) {
      label.innerHTML = node.label;
      label.style.cssText = "";
    }
  }

  function findPos(p) {
    var pos = -1;
    sel.forEach(function (d, i) {
      if (d.id === p.id) {
        pos = i;
      }
    });
    return pos;
  }

  function is_selected(p) {
    return findPos({ id: p.id }) !== -1;
  }

  function open_path(p) {
    var leaf = oVT.tree.getLeaf(p.id, true);
    if (!leaf) {
      return { _status: false };
    }
    var cur = leaf.parentElement;
    while (cur && cur !== oVT.tree.tree) {
      if (cur.classList && cur.classList.contains("vtree-leaf")) {
        oVT.tree.open(cur.getAttribute("data-vtree-id"));
      }
      cur = cur.parentElement;
    }
    return { _status: true };
  }

  function select(p) {
    var id = p.id;
    var tag = p.tag || default_tag;
    var node = oVT.nodes_dic[id];
    if (!node) {
      return { _status: false };
    }
    if (is_selected({ id: id })) {
      return { _status: true };
    }
    if (max_sel > 0 && sel.length >= max_sel) {
      if (on_refused) {
        on_refused({ reason: "max", id: id, node: node, sel: sel });
      }
      return { _status: false };
    }
    sel.push({ id: id, node: node, tag: tag });
    markLeaf({ id: id, on: true, tag: tag });
    if (on_change) {
      on_change({ action: "add", id: id, node: node, tag: tag, sel: sel });
    }
    return { _status: true };
  }

  function unselect(p) {
    var id = p.id;
    var pos = findPos({ id: id });
    if (pos === -1) {
      return { _status: false };
    }
    var removed = sel[pos];
    sel.splice(pos, 1);
    markLeaf({ id: id, on: false });
    if (on_change) {
      on_change({ action: "remove", id: id, node: removed.node, tag: removed.tag, sel: sel });
    }
    return { _status: true };
  }

  function clear(p) {
    var ids = sel.map(function (d) { return d.id; });
    ids.forEach(function (id) {
      unselect({ id: id });
    });
    return { _status: true };
  }

  // --- clic utilisateur
  function onSelect(id, node) {
    var leaf = oVT.tree.getLeaf(id, true);
    if (leaf) {
      leaf.classList.remove("vtree-selected");   // réarme le clic suivant sur le même nœud
    }
    if (!is_selectable(node)) {
      oVT.tree.toggle(id);
      return;
    }
    if (is_selected({ id: id })) {
      unselect({ id: id });
      return;
    }
    select({ id: id, tag: default_tag });
  }

  // --- arbre de base (_vanillaTree0)
  var opt0 = {};
  Object.keys(opt).forEach(function (k) {
    opt0[k] = opt[k];
  });
  opt0.on_select = onSelect;

  oVT = _vanillaTree0({ div_tgt: div_tgt, tree_data: tree_data, opt: opt0 });

  // --- pré-sélection
  pre_sel.forEach(function (d) {
    var res = select({ id: d.id, tag: d.tag });
    if (res._status) {
      open_path({ id: d.id });
    }
  });

  return {
    _status: true,
    oVT: oVT,
    tree: oVT.tree,
    nodes_dic: oVT.nodes_dic,
    sel: sel,
    select: select,
    unselect: unselect,
    clear: clear,
    open_path: open_path,
    is_selected: is_selected
  };
}

