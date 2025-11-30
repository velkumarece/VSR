import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';


const AddUpdateEmployeeComponent = () => {

    const [signalName, setSignalName] = useState('')
    const [bitLength, setBitLength] = useState('')
    const [byteOrder, setbyteOrder] = useState('')
    const [spos, setStartPosition] = useState('')
    const [ival, setInitialValue] = useState('')
    const [msgType, setMessageType] = useState('')
    const [isSecOc, setIsSecoc] = useState('')
    const [isE2e, setIsE2E] = useState('')
    const [interFaceName, setInterfaceName] = useState('')
    const [pduName, setPDUName] = useState('')
    const [pbit, setPDUBitLength] = useState('')
    const [ctime, setCyclicTime] = useState('')
    const [fname, setFrameName] = useState('')
    const [fbit, setFrameBitLength] = useState('')
    const [min, setMin] = useState('')
    const [max, setMax] = useState('')
    const [offset, setOffset] = useState('')
    const [factor, setFactor] = useState('')
    const [enumeration, setEnumeration] = useState('')
    const [unit, setUnit] = useState('')
    const [adt, setADT] = useState('')
    const [idt, setIdt] = useState('')
    const [txEcu, settxEcu] = useState('')
    const [rxEcu, setrxEcu] = useState('')
    const [txLDM, setTxLdm] = useState('')
    const [txBB, setTxBB] = useState('')
    const [txLF, setTxLF] = useState('')
    const [rxLDM, setRxLdm] = useState('')
    const [rxBB, setRxBB] = useState('')
    const [rxLF, setRxLF] = useState('')
    const [interfaceType, setInterfaceType] = useState('')
    const history = useNavigate();
    const { id } = useParams();
    const signal = { signalName, bitLength }
    const [ise2eChecked, sete2eIsChecked, isSecOcChecked, setSecOcIsChecked] = useState(false);
    const [employees, setEmployees] = useState([])
    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();
        if (id) {
            EmployeeService.updateEmployee(id, signal).then((response) => {
                setEmployees(response.data)
                console.log("response data", response.data)
                window.location.href = "/employees";

            }).catch(error => {
                console.log(error)
            })

        } else {
            EmployeeService.createEmployee(signal).then((response) => {

                console.log(response.data)

                window.location.href = "/employees";

            }).catch(error => {
                console.log(error)
            })
        }

    }

    useEffect(() => {

        EmployeeService.getEmployeeById(id).then((response) => {
            setSignalName(response.data.signalName)
            setBitLength(response.data.bitLength)
            setbyteOrder(response.data.byteOrder)
            setStartPosition(response.data.spos)
            setInitialValue(response.data.ival)
            setMessageType(response.data.msgType)
            setIsSecoc(response.data.isSecOc)
            setIsE2E(response.data.isE2e)
            setInterfaceName(response.data.interFaceName)
            setPDUName(response.data.pduName)
            setPDUBitLength(response.data.pbit)
            setCyclicTime(response.data.ctime)
            setFrameName(response.data.fname)
            setFrameBitLength(response.data.fbit)
            setMin(response.data.min)
            setMax(response.data.max)
            setOffset(response.data.offset)
            setFactor(response.data.factor)
            setEnumeration(response.data.enumeration)
            setUnit(response.data.unit)
            setADT(response.data.adt)
            setIdt(response.data.idt)
            settxEcu(response.data.txEcu)
            setrxEcu(response.data.rxEcu)
            setTxLdm(response.data.txLDM)
            setTxBB(response.data.txBB)
            setTxLF(response.data.txLF)
            setRxLdm(response.data.rxLDMxLDM)
            setRxBB(response.data.rxBB)
            setRxLF(response.data.rxLF)
            setInterfaceType(response.data.interfaceType)

        }).catch(error => {
            console.log(error)
        })
    }, [])

    const title = () => {

        if (id) {
            return <h2 className="text-center">Update Employee</h2>
        } else {
            return <h2 className="text-center">Add Employee</h2>
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        const formdata = new FormData(e.target)
        const SignalInfo = {}
        formdata.forEach(function (value, prop) {
            SignalInfo[prop] = value
        })
        const signal = e.target.value;
        console.log('json:', SignalInfo);
        console.log('e.target.value submitted:', e.target.signalName.value);
        // Here you would typically send formData to an API, save to local storage, etc.
        // signal = e.v
        EmployeeService.createEmployee(SignalInfo).then((response) => {

            window.location.href = "/employees";

        }).catch(error => {
            console.log(error)
        })
    };

    const handleChange = (event) => {
        setSecOcIsChecked(event.target.checked);
    };

    const handleChangeE2e = (event) => {
        sete2eIsChecked(event.target.checked);
    };





    return (
        <Container fluid className="full-viewport-height">
            <Form onSubmit={handleSubmit}>
                <Form.Group as={Row} className="mb-3  pt-3" controlId="formHorizontalEmail">
                    <Form.Label column sm={2} pt-1>
                        Signal Name
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="signal" name="signalName" value={signalName} onChange={(e) => setSignalName(e.target.value)} />
                    </Col>

                    <Form.Label column sm={1} pt-1>
                        Bit Length
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Bit Length" name="bitLength" value={bitLength}  onChange={(e) => setBitLength(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1} pt-1>
                        Byte Order
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Byte Order" name="byteOrder" value={byteOrder} onChange={(e) => setbyteOrder(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-2" controlId="formHorizontalEmail">
                    <Form.Label column sm={2} pt-1>
                        Start Position
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Start Position" name="spos" value={spos} onChange={(e) => setStartPosition(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1} pt-1>
                        Initial Value
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder=" Initial Value" name="ival" value={ival} onChange={(e) => setInitialValue(e.target.value)} />
                    </Col>


                    <Form.Label column sm={1} pt-1>
                        Msg SendType
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Msg SendType" name="msgType" value={msgType} onChange={(e) => setMessageType(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-2" controlId="formHorizontalEmail">

                    <Col sm={2}>
                        <Form.Check
                            type="checkbox"
                            id="isSecOc"
                            label="Is SecOc" name="isSecOc" checked={isSecOcChecked}
                            onChange={handleChange} value={isSecOc}
                        />
                    </Col>

                    <Col sm={2}>
                        <Form.Check
                            type="checkbox"
                            id="isE2e"
                            label="Is E2E" name="isE2e" checked={ise2eChecked}
                            onChange={handleChangeE2e}
                        />
                    </Col>

                    <Form.Label column sm={1}>
                        Interface Name
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Interface Name" name="interFaceName"value={interFaceName}  onChange={(e) => setInterfaceName(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1} pt-1>
                        PDU Name
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder=" PDU Name" name="pduName" value={pduName} onChange={(e) => setPDUName(e.target.value)} />
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-2" controlId="formHorizontalEmail">
                    <Form.Label column sm={2}>
                        PDU BitLength
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder=" PDU BitLength" name="pbit"  value={pbit} onChange={(e) => setPDUBitLength(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1}>
                        Cyclic Time
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder=" Cyclic Time" name="ctime" value={ctime} onChange={(e) => setCyclicTime(e.target.value)}/>
                    </Col>


                    <Form.Label column sm={2}>
                        Frame Name
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Frame Name" name="fname" value={fname} onChange={(e) => setFrameName(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-2" controlId="formHorizontalEmail">
                    <Form.Label column sm={2} >
                        Frame BitLength
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Frame BitLength" name="fbit" value={fbit} onChange={(e) => setFrameBitLength(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1}>
                        Min
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Min" name="min" value={min} onChange={(e) => setMin(e.target.value)}/>
                    </Col>


                    <Form.Label column sm={1}>
                        Max
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Max" name="max" value={max} onChange={(e) => setMax(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-2" controlId="formHorizontalEmail">
                    <Form.Label column sm={1}>
                        Offset
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Offset" name="offset" value={offset} onChange={(e) => setOffset(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1}>
                        Factor
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Factor" name="factor" value={factor} onChange={(e) => setFactor(e.target.value)}/>
                    </Col>


                    <Form.Label column sm={1}>
                        Enumeration
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="EmailEnumeration" name="enumeration" value={enumeration} onChange={(e) => setEnumeration(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-4" controlId="formHorizontalEmail" >
                    <Form.Label column sm={1}>
                        Unit
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Unit" name="unit" value={unit} onChange={(e) => setUnit(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1}>
                        ADT
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Application Data Type" name="adt" value={adt} onChange={(e) => setADT(e.target.value)}/>
                    </Col>


                    <Form.Label column sm={1}>
                        IDT
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Implementation Type" name="idt" value={idt} onChange={(e) => setIdt(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-4" controlId="formHorizontalEmail">
                    <Form.Label column sm={1} >
                        Tx ECU
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Tx ECU" name="txEcu" value={txEcu} onChange={(e) => settxEcu(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1}>
                        Rx ECU
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Rx ECU" name="rxEcu" value={rxEcu} onChange={(e) => setrxEcu(e.target.value)}/>
                    </Col>


                    <Form.Label column sm={1}>
                        Tx LF Domain
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Tx LF Domain" name="txLDM"  value={txLDM} onChange={(e) => setTxLdm(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-4" controlId="formHorizontalEmail">
                    <Form.Label column sm={1}>
                        Tx Building Block
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Tx Building Block" name="txBB" value={txBB}  onChange={(e) => setTxBB(e.target.value)}/>
                    </Col>

                    <Form.Label column sm={1} >
                        Tx Logical Function
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Tx Logical Function" name="txLF" value={txLF} onChange={(e) => setTxLF(e.target.value)}/>
                    </Col>


                    <Form.Label column sm={1}>
                        Rx LF Domain
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Rx LF Domain" name="rxLDM" value={rxLDM} onChange={(e) => setRxLdm(e.target.value)}/>
                    </Col>

                </Form.Group>

                <Form.Group as={Row} className="mb-3  pt-4" controlId="formHorizontalEmail">
                    <Form.Label column sm={1}>
                        Rx Building Block
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Rx Building Block" name="rxBB" value={rxBB} onChange={(e) => setRxBB(e.target.value)} />
                    </Col>

                    <Form.Label column sm={1}>
                        Rx Logical Function
                    </Form.Label>
                    <Col sm={3}>
                        <Form.Control type="text" placeholder="Rx Logical Function" name="rxLF"  value={rxLF} onChange={(e) => setRxLF(e.target.value)}/>
                    </Col>
                    <Form.Label column sm={1}>
                        Interface Type
                    </Form.Label>
                    <Col sm={2}>
                        <Form.Control type="text" placeholder="Interface Type" name="interfaceType" value={interfaceType} onChange={(e) => setInterfaceType(e.target.value)}/>
                    </Col>
                    <Button variant="primary" type="submit">
                        Submit </Button>
                </Form.Group>
            </Form>
        </Container>
    )
}

export default AddUpdateEmployeeComponent;