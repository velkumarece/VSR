
package com.Jonas.springbootbackend.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "VH_Signal")
public class SignalInfo{
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "Signal_Name")
    private String signalName;
    @Column(name = "Bit_length")
    private int bitLength;
    @Column(name = "Byte_Order")
    private String byteOrder;
    @Column(name = "Sop")
    private int  spos;
    @Column(name = "Intial_Value")
    private int  ival;
    @Column(name = "Msg_Type")
    private String msgType;
    @Column(name = "Is_SecOC")
    private String isSecOc;
    @Column(name = "Is_E2E")
    private String isE2e;
    @Column(name = "InterFace_Name")
    private String interFaceName;
    @Column(name = "PDU_Name")
    private String pduName;
    @Column(name = "PDU_Length")
    private int  pbit;
    @Column(name = "Cyclic_Time")
    private int  ctime;
    @Column(name = "Frame_Name")
    private String fname;
    @Column(name = "Frame_Length")
    private int  fbit;
    @Column(name = "Min")
    private int  min;
    @Column(name = "Max")
    private int  max;
    @Column(name = "Cm_Offs")
    private int  offset;
    @Column(name = "Factor")
    private int  factor;
    @Column(name = "Enum")
    private String enumeration;
    @Column(name = "Unit")
    private String unit;
    @Column(name = "Adt")
    private String adt;
    @Column(name = "Idt")
    private String idt;
    @Column(name = "TX_ECU")
    private String txEcu;
    @Column(name = "RX_ECU")
    private String rxEcu;
    @Column(name = "TX_LDM")
    private String txLDM;
    @Column(name = "TX_BB")
    private String txBB;
    @Column(name = "TX_LF")
    private String txLF;
    @Column(name = "RX_LDM")
    private String rxLDM;
    @Column(name = "RX_BB")
    private String rxBB;
    @Column(name = "RX_LF")
    private String rxLF;
    @Column(name = "Interface_Type")
    private String interfaceType;
    
    public SignalInfo() {
    	
    }
    
    public SignalInfo(Long id, String signalName, int bitLength, String byteOrder, int spos, int ival, String msgType,
			String isSecOc, String isE2e, String interFaceName, String pduName, int pbit, int ctime, String fname,
			int fbit, int min, int max, int offset, int factor, String enumeration, String unit, String adt, String idt,
			String txEcu, String rxEcu, String txLDM, String txBB, String txLF, String rxLDM, String rxBB, String rxLF,
			String interfaceType) {
		super();
		this.id = id;
		this.signalName = signalName;
		this.bitLength = bitLength;
		this.byteOrder = byteOrder;
		this.spos = spos;
		this.ival = ival;
		this.msgType = msgType;
		this.isSecOc = isSecOc;
		this.isE2e = isE2e;
		this.interFaceName = interFaceName;
		this.pduName = pduName;
		this.pbit = pbit;
		this.ctime = ctime;
		this.fname = fname;
		this.fbit = fbit;
		this.min = min;
		this.max = max;
		this.offset = offset;
		this.factor = factor;
		this.enumeration = enumeration;
		this.unit = unit;
		this.adt = adt;
		this.idt = idt;
		this.txEcu = txEcu;
		this.rxEcu = rxEcu;
		this.txLDM = txLDM;
		this.txBB = txBB;
		this.txLF = txLF;
		this.rxLDM = rxLDM;
		this.rxBB = rxBB;
		this.rxLF = rxLF;
		this.interfaceType = interfaceType;
	}

	public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }


	public String getSignalName() {
		return signalName;
	}


	public void setSignalName(String signalName) {
		this.signalName = signalName;
	}


	public int getBitLength() {
		return bitLength;
	}


	public void setBitLength(int bitLength) {
		this.bitLength = bitLength;
	}


	public String getByteOrder() {
		return byteOrder;
	}


	public void setByteOrder(String byteOrder) {
		this.byteOrder = byteOrder;
	}

	public int getSpos() {
		return spos;
	}

	public void setSpos(int spos) {
		this.spos = spos;
	}

	public int getIval() {
		return ival;
	}

	public void setIval(int ival) {
		this.ival = ival;
	}

	public String getMsgType() {
		return msgType;
	}

	public void setMsgType(String msgType) {
		this.msgType = msgType;
	}

	public String getIsSecOc() {
		return isSecOc;
	}

	public void setIsSecOc(String isSecOc) {
		this.isSecOc = isSecOc;
	}

	public String getIsE2e() {
		return isE2e;
	}

	public void setIsE2e(String isE2e) {
		this.isE2e = isE2e;
	}

	public String getInterFaceName() {
		return interFaceName;
	}

	public void setInterFaceName(String interFaceName) {
		this.interFaceName = interFaceName;
	}

	public String getPduName() {
		return pduName;
	}

	public void setPduName(String pduName) {
		this.pduName = pduName;
	}

	public int getPbit() {
		return pbit;
	}

	public void setPbit(int pbit) {
		this.pbit = pbit;
	}

	public int getCtime() {
		return ctime;
	}

	public void setCtime(int ctime) {
		this.ctime = ctime;
	}

	public String getFname() {
		return fname;
	}

	public void setFname(String fname) {
		this.fname = fname;
	}

	public int getFbit() {
		return fbit;
	}

	public void setFbit(int fbit) {
		this.fbit = fbit;
	}

	public int getMin() {
		return min;
	}

	public void setMin(int min) {
		this.min = min;
	}

	public int getMax() {
		return max;
	}

	public void setMax(int max) {
		this.max = max;
	}

	public int getOffset() {
		return offset;
	}

	public void setOffset(int offset) {
		this.offset = offset;
	}

	public int getFactor() {
		return factor;
	}

	public void setFactor(int factor) {
		this.factor = factor;
	}

	public String getEnumeration() {
		return enumeration;
	}

	public void setEnumeration(String enumeration) {
		this.enumeration = enumeration;
	}

	public String getUnit() {
		return unit;
	}

	public void setUnit(String unit) {
		this.unit = unit;
	}

	public String getAdt() {
		return adt;
	}

	public void setAdt(String adt) {
		this.adt = adt;
	}

	public String getIdt() {
		return idt;
	}

	public void setIdt(String idt) {
		this.idt = idt;
	}

	public String getTxEcu() {
		return txEcu;
	}

	public void setTxEcu(String txEcu) {
		this.txEcu = txEcu;
	}

	public String getRxEcu() {
		return rxEcu;
	}

	public void setRxEcu(String rxEcu) {
		this.rxEcu = rxEcu;
	}

	public String getTxLDM() {
		return txLDM;
	}

	public void setTxLDM(String txLDM) {
		this.txLDM = txLDM;
	}

	public String getTxBB() {
		return txBB;
	}

	public void setTxBB(String txBB) {
		this.txBB = txBB;
	}

	public String getTxLF() {
		return txLF;
	}

	public void setTxLF(String txLF) {
		this.txLF = txLF;
	}

	public String getRxLDM() {
		return rxLDM;
	}

	public void setRxLDM(String rxLDM) {
		this.rxLDM = rxLDM;
	}

	public String getRxBB() {
		return rxBB;
	}

	public void setRxBB(String rxBB) {
		this.rxBB = rxBB;
	}

	public String getRxLF() {
		return rxLF;
	}

	public void setRxLF(String rxLF) {
		this.rxLF = rxLF;
	}

	public String getInterfaceType() {
		return interfaceType;
	}

	public void setInterfaceType(String interfaceType) {
		this.interfaceType = interfaceType;
	}

   
    
}
