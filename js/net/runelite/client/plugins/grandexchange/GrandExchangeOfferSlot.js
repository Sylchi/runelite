import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { GrandExchangeOffer } from '../../../api/GrandExchangeOffer.js';
import { BOUGHT } from '../../../api/GrandExchangeOfferState.js';
import { BUYING } from '../../../api/GrandExchangeOfferState.js';
import { CANCELLED_BUY } from '../../../api/GrandExchangeOfferState.js';
import { CANCELLED_SELL } from '../../../api/GrandExchangeOfferState.js';
import { EMPTY } from '../../../api/GrandExchangeOfferState.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { ThinProgressBar } from '../../ui/components/ThinProgressBar.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GrandExchangePlugin } from './GrandExchangePlugin.js';

export class GrandExchangeOfferSlot extends JPanel {
  static __f_PANEL_HEIGHT_done = false;
  static get PANEL_HEIGHT() {
    if (!GrandExchangeOfferSlot.__f_PANEL_HEIGHT_done) { GrandExchangeOfferSlot.__f_PANEL_HEIGHT_done = true; GrandExchangeOfferSlot.__f_PANEL_HEIGHT = 45; }
    return GrandExchangeOfferSlot.__f_PANEL_HEIGHT;
  }
  static set PANEL_HEIGHT(v) { GrandExchangeOfferSlot.__f_PANEL_HEIGHT = v; GrandExchangeOfferSlot.__f_PANEL_HEIGHT_done = true; }
  static __f_FACE_CARD_done = false;
  static get FACE_CARD() {
    if (!GrandExchangeOfferSlot.__f_FACE_CARD_done) { GrandExchangeOfferSlot.__f_FACE_CARD_done = true; GrandExchangeOfferSlot.__f_FACE_CARD = "FACE_CARD"; }
    return GrandExchangeOfferSlot.__f_FACE_CARD;
  }
  static set FACE_CARD(v) { GrandExchangeOfferSlot.__f_FACE_CARD = v; GrandExchangeOfferSlot.__f_FACE_CARD_done = true; }
  static __f_DETAILS_CARD_done = false;
  static get DETAILS_CARD() {
    if (!GrandExchangeOfferSlot.__f_DETAILS_CARD_done) { GrandExchangeOfferSlot.__f_DETAILS_CARD_done = true; GrandExchangeOfferSlot.__f_DETAILS_CARD = "DETAILS_CARD"; }
    return GrandExchangeOfferSlot.__f_DETAILS_CARD;
  }
  static set DETAILS_CARD(v) { GrandExchangeOfferSlot.__f_DETAILS_CARD = v; GrandExchangeOfferSlot.__f_DETAILS_CARD_done = true; }
  static __f_RIGHT_ARROW_ICON;
  static get RIGHT_ARROW_ICON() {
    GrandExchangeOfferSlot.__clinit();
    return GrandExchangeOfferSlot.__f_RIGHT_ARROW_ICON;
  }
  static set RIGHT_ARROW_ICON(v) { GrandExchangeOfferSlot.__clinit(); GrandExchangeOfferSlot.__f_RIGHT_ARROW_ICON = v; }
  static __f_LEFT_ARROW_ICON;
  static get LEFT_ARROW_ICON() {
    GrandExchangeOfferSlot.__clinit();
    return GrandExchangeOfferSlot.__f_LEFT_ARROW_ICON;
  }
  static set LEFT_ARROW_ICON(v) { GrandExchangeOfferSlot.__clinit(); GrandExchangeOfferSlot.__f_LEFT_ARROW_ICON = v; }
  grandExchangePlugin;
  container = new JPanel();
  cardLayout = new CardLayout();
  itemIcon = new JLabel();
  itemName = new JLabel();
  offerInfo = new JLabel();
  itemPrice = new JLabel();
  offerSpent = new JLabel();
  progressBar = new ThinProgressBar();
  showingFace = true;

  static __ctorParams = {
    1: [{ type: "GrandExchangePlugin", ctor: () => GrandExchangePlugin }],
  };

  constructor(grandExchangePlugin) {
    super(...arguments);
    (this.grandExchangePlugin = grandExchangePlugin);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    setBorder(new EmptyBorder(7, 0, 0, 0));
    let ml = new (class extends MouseAdapter { mousePressed(mouseEvent) {
      if (SwingUtilities.isLeftMouseButton(mouseEvent))
      {
        this.switchPanel();
      }
}
mouseEntered(mouseEvent) {
      this.container.setBackground(ColorScheme.DARKER_GRAY_HOVER_COLOR);
}
mouseExited(mouseEvent) {
      this.container.setBackground(ColorScheme.DARKER_GRAY_COLOR);
}
 })();
    this.container.setLayout(this.cardLayout);
    this.container.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let faceCard = new JPanel();
    faceCard.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    faceCard.setLayout(new BorderLayout());
    faceCard.addMouseListener(ml);
    this.itemIcon.setVerticalAlignment(JLabel.CENTER);
    this.itemIcon.setHorizontalAlignment(JLabel.CENTER);
    this.itemIcon.setPreferredSize(new Dimension(45, GrandExchangeOfferSlot.PANEL_HEIGHT));
    this.itemName.setForeground(Color.WHITE);
    this.itemName.setVerticalAlignment(JLabel.BOTTOM);
    this.itemName.setFont(FontManager.getRunescapeSmallFont());
    this.offerInfo.setForeground(ColorScheme.LIGHT_GRAY_COLOR);
    this.offerInfo.setVerticalAlignment(JLabel.TOP);
    this.offerInfo.setFont(FontManager.getRunescapeSmallFont());
    let switchFaceViewIcon = new JLabel();
    switchFaceViewIcon.setIcon(GrandExchangeOfferSlot.RIGHT_ARROW_ICON);
    switchFaceViewIcon.setVerticalAlignment(JLabel.CENTER);
    switchFaceViewIcon.setHorizontalAlignment(JLabel.CENTER);
    switchFaceViewIcon.setPreferredSize(new Dimension(30, GrandExchangeOfferSlot.PANEL_HEIGHT));
    let offerFaceDetails = new JPanel();
    offerFaceDetails.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    offerFaceDetails.setLayout(new GridLayout(2, 1, 0, 2));
    offerFaceDetails.add(this.itemName);
    offerFaceDetails.add(this.offerInfo);
    faceCard.add(offerFaceDetails, BorderLayout.CENTER);
    faceCard.add(this.itemIcon, BorderLayout.WEST);
    faceCard.add(switchFaceViewIcon, BorderLayout.EAST);
    let detailsCard = new JPanel();
    detailsCard.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    detailsCard.setLayout(new BorderLayout());
    detailsCard.setBorder(new EmptyBorder(0, 15, 0, 0));
    detailsCard.addMouseListener(ml);
    this.itemPrice.setForeground(Color.WHITE);
    this.itemPrice.setVerticalAlignment(JLabel.BOTTOM);
    this.itemPrice.setFont(FontManager.getRunescapeSmallFont());
    this.offerSpent.setForeground(Color.WHITE);
    this.offerSpent.setVerticalAlignment(JLabel.TOP);
    this.offerSpent.setFont(FontManager.getRunescapeSmallFont());
    let switchDetailsViewIcon = new JLabel();
    switchDetailsViewIcon.setIcon(GrandExchangeOfferSlot.LEFT_ARROW_ICON);
    switchDetailsViewIcon.setVerticalAlignment(JLabel.CENTER);
    switchDetailsViewIcon.setHorizontalAlignment(JLabel.CENTER);
    switchDetailsViewIcon.setPreferredSize(new Dimension(30, GrandExchangeOfferSlot.PANEL_HEIGHT));
    let offerDetails = new JPanel();
    offerDetails.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    offerDetails.setLayout(new BoxLayout(offerDetails, BoxLayout.PAGE_AXIS));
    offerDetails.setPreferredSize(new Dimension(0, GrandExchangeOfferSlot.PANEL_HEIGHT));
    let offerDetailsWrapper = new JPanel();
    offerDetailsWrapper.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    offerDetailsWrapper.setLayout(new BoxLayout(offerDetailsWrapper, BoxLayout.PAGE_AXIS));
    offerDetailsWrapper.add(this.itemPrice);
    offerDetailsWrapper.add(this.offerSpent);
    offerDetails.add(Box.createVerticalGlue());
    offerDetails.add(offerDetailsWrapper);
    offerDetails.add(Box.createVerticalGlue());
    detailsCard.add(offerDetails, BorderLayout.CENTER);
    detailsCard.add(switchDetailsViewIcon, BorderLayout.EAST);
    this.container.add(faceCard, GrandExchangeOfferSlot.FACE_CARD);
    this.container.add(detailsCard, GrandExchangeOfferSlot.DETAILS_CARD);
    this.cardLayout.show(this.container, GrandExchangeOfferSlot.FACE_CARD);
    add(this.container, BorderLayout.CENTER);
    add(this.progressBar, BorderLayout.SOUTH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeOfferSlot.__clinitDone) return;
    GrandExchangeOfferSlot.__clinitDone = true;
    let rightArrow = ImageUtil.alphaOffset(ImageUtil.loadImageResource((GrandExchangeOfferSlot).class, "/util/arrow_right.png"), 0.25);
    (GrandExchangeOfferSlot.RIGHT_ARROW_ICON = new ImageIcon(rightArrow));
    (GrandExchangeOfferSlot.LEFT_ARROW_ICON = new ImageIcon(ImageUtil.flipImage(rightArrow, true, false)));
  }

  updateOffer(offerItem, itemImage, newOffer) {
    if (((newOffer == null) || (newOffer.getState() == EMPTY)))
    {
      return;
    }
    else
    {
      this.cardLayout.show(this.container, GrandExchangeOfferSlot.FACE_CARD);
      this.itemName.setText(offerItem.getMembersName());
      this.itemIcon.setIcon(new ImageIcon(itemImage));
      let buying = (((newOffer.getState() == BOUGHT) || (newOffer.getState() == BUYING)) || (newOffer.getState() == CANCELLED_BUY));
      let offerState = (buying ? "Bought " : "Sold ");
      (QuantityFormatter.quantityToRSDecimalStack(newOffer.getQuantitySold()) + " / ");
      QuantityFormatter.quantityToRSDecimalStack(newOffer.getTotalQuantity());
      this.offerInfo.setText(offerState);
      this.itemPrice.setText(this.htmlLabel("Price each: ", QuantityFormatter.formatNumber(newOffer.getPrice())));
      let action = (buying ? "Spent: " : "Received: ");
      this.offerSpent.setText(this.htmlLabel(action, ((QuantityFormatter.formatNumber(newOffer.getSpent()) + " / ") + QuantityFormatter.formatNumber((newOffer.getPrice() * newOffer.getTotalQuantity())))));
      this.progressBar.setForeground(this.getProgressColor(newOffer));
      this.progressBar.setMaximumValue(newOffer.getTotalQuantity());
      this.progressBar.setValue(newOffer.getQuantitySold());
      let popupMenu = new JPopupMenu();
      popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
      let openGeLink = new JMenuItem("Open Grand Exchange website");
      openGeLink.addActionListener((e) => this.grandExchangePlugin.openGeLink(offerItem.getMembersName(), offerItem.getId()));
      popupMenu.add(openGeLink);
      for (const c of this.container.getComponents())
      {
        if ((c instanceof JPanel))
        {
          let panel = c;
          panel.setToolTipText(this.htmlTooltip((((this.progressBar.getPercentage()) | 0) + "%")));
          panel.setComponentPopupMenu(popupMenu);
        }
      }
    }
    revalidate();
  }

  htmlTooltip(value_) {
    return (((("<html><body style = 'color:" + ColorUtil.toHexColor(ColorScheme.LIGHT_GRAY_COLOR)) + "'>Progress: <span style = 'color:white'>") + value_) + "</span></body></html>");
  }

  htmlLabel(key, value_) {
    return (((((("<html><body style = 'color:white'>" + key) + "<span style = 'color:") + ColorUtil.toHexColor(ColorScheme.LIGHT_GRAY_COLOR)) + "'>") + value_) + "</span></body></html>");
  }

  switchPanel() {
    (this.showingFace = (!this.showingFace));
    this.cardLayout.show(this.container, (this.showingFace ? GrandExchangeOfferSlot.FACE_CARD : GrandExchangeOfferSlot.DETAILS_CARD));
  }

  getProgressColor(offer) {
    if (((offer.getState() == CANCELLED_BUY) || (offer.getState() == CANCELLED_SELL)))
    {
      return ColorScheme.PROGRESS_ERROR_COLOR;
    }
    if ((offer.getQuantitySold() == offer.getTotalQuantity()))
    {
      return ColorScheme.PROGRESS_COMPLETE_COLOR;
    }
    return ColorScheme.PROGRESS_INPROGRESS_COLOR;
  }

}

